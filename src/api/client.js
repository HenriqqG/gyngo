import seed from "@/data/seed.json";

/**
 * A camada de dados do Gyngô. Não há servidor: o conteúdo inicial vem de
 * src/data/seed.json e tudo o que a pessoa cria (conta, perfil, favoritos,
 * pedidos do mural, conversas) fica guardado no navegador dela (localStorage).
 *
 * As telas usam `api.entities.<Entidade>`, `api.auth` e `api.arquivos`.
 */

const CHAVE_BANCO = "gyngo:banco:v1";
const CHAVE_USUARIOS = "gyngo:usuarios:v1";
const CHAVE_SESSAO = "gyngo:sessao:v1";
const VISITANTE = "__visitante__";

const noNavegador = typeof window !== "undefined";

function ler(chave, padrao) {
  if (!noNavegador) return padrao;
  try {
    const bruto = window.localStorage.getItem(chave);
    return bruto ? JSON.parse(bruto) : padrao;
  } catch {
    return padrao;
  }
}

function gravar(chave, valor) {
  if (!noNavegador) return;
  window.localStorage.setItem(chave, JSON.stringify(valor));
}

function novoId() {
  if (noNavegador && window.crypto?.randomUUID) return window.crypto.randomUUID().replace(/-/g, "").slice(0, 24);
  return `${Date.now().toString(16)}${Math.random().toString(16).slice(2, 12)}`;
}

function erro(mensagem, status) {
  return Object.assign(new Error(mensagem), { status });
}

// ---------------------------------------------------------------- banco

/** O banco inteiro: `{ Entidade: [registros] }`. Na primeira visita é uma cópia do seed. */
function banco() {
  const salvo = ler(CHAVE_BANCO, null);
  if (salvo) {
    // Uma entidade nova no seed aparece para quem já tinha o banco salvo.
    for (const nome of Object.keys(seed)) if (!salvo[nome]) salvo[nome] = structuredClone(seed[nome]);
    return salvo;
  }
  const inicial = structuredClone(seed);
  gravar(CHAVE_BANCO, inicial);
  return inicial;
}

function salvarBanco(dados) {
  gravar(CHAVE_BANCO, dados);
}

// Avisa a própria aba e as outras abas abertas (o chat usa isso para receber mensagens).
const ouvintes = {};
const canal = noNavegador && "BroadcastChannel" in window ? new BroadcastChannel("gyngo") : null;

function avisar(entidade, evento, repassar = true) {
  for (const ouvinte of ouvintes[entidade] || []) {
    try {
      ouvinte(evento);
    } catch {
      // Um ouvinte com erro não impede os outros.
    }
  }
  if (repassar) canal?.postMessage({ entidade, evento });
}

if (canal) canal.onmessage = ({ data }) => data?.entidade && avisar(data.entidade, data.evento, false);

/** Igualdade por campo; num campo que é lista, basta a lista conter o valor. */
function combina(registro, consulta = {}) {
  return Object.entries(consulta).every(([campo, esperado]) => {
    const valor = registro[campo];
    return Array.isArray(valor) && !Array.isArray(esperado) ? valor.includes(esperado) : valor === esperado;
  });
}

/** "nome" ordena crescente, "-nome" decrescente. */
function ordenar(lista, sort) {
  if (!sort) return lista;
  const desc = sort.startsWith("-");
  const campo = desc ? sort.slice(1) : sort;
  return [...lista].sort((a, b) => {
    const x = a[campo];
    const y = b[campo];
    if (x == null && y == null) return 0;
    if (x == null) return 1;
    if (y == null) return -1;
    const ordem = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "pt-BR");
    return desc ? -ordem : ordem;
  });
}

function entidade(nome) {
  const todos = () => banco()[nome] || [];

  const criarUm = (dados, registros) => {
    const agora = new Date().toISOString();
    const registro = {
      ...dados,
      id: novoId(),
      created_date: agora,
      updated_date: agora,
      created_by_id: sessaoId() || VISITANTE,
    };
    registros.push(registro);
    return registro;
  };

  return {
    async filter(consulta = {}, { sort, limit } = {}) {
      const achados = ordenar(todos().filter((r) => combina(r, consulta)), sort);
      return limit ? achados.slice(0, limit) : achados;
    },
    async list(sort, limit) {
      return this.filter({}, { sort, limit });
    },
    async get(id) {
      const registro = todos().find((r) => r.id === id);
      if (!registro) throw erro("Registro não encontrado", 404);
      return registro;
    },
    async create(dados) {
      const tudo = banco();
      const registro = criarUm(dados, (tudo[nome] ||= []));
      salvarBanco(tudo);
      avisar(nome, { type: "create", id: registro.id, data: registro });
      return registro;
    },
    async bulkCreate(lista) {
      const tudo = banco();
      const criados = lista.map((dados) => criarUm(dados, (tudo[nome] ||= [])));
      salvarBanco(tudo);
      for (const registro of criados) avisar(nome, { type: "create", id: registro.id, data: registro });
      return criados;
    },
    async update(id, dados) {
      const tudo = banco();
      const indice = (tudo[nome] || []).findIndex((r) => r.id === id);
      if (indice < 0) throw erro("Registro não encontrado", 404);
      const registro = { ...tudo[nome][indice], ...dados, id, updated_date: new Date().toISOString() };
      tudo[nome][indice] = registro;
      salvarBanco(tudo);
      avisar(nome, { type: "update", id, data: registro });
      return registro;
    },
    async delete(id) {
      const tudo = banco();
      tudo[nome] = (tudo[nome] || []).filter((r) => r.id !== id);
      salvarBanco(tudo);
      avisar(nome, { type: "delete", id });
    },
    /** Chama `ouvinte({ type, id, data })` a cada mudança; devolve a função que cancela. */
    subscribe(ouvinte) {
      (ouvintes[nome] ||= new Set()).add(ouvinte);
      return () => ouvintes[nome].delete(ouvinte);
    },
  };
}

const entidades = {};
const entities = new Proxy(entidades, {
  get: (alvo, nome) => (typeof nome === "string" ? (alvo[nome] ||= entidade(nome)) : undefined),
});

// ---------------------------------------------------------------- contas

const sessaoId = () => ler(CHAVE_SESSAO, null)?.userId ?? null;
const usuarios = () => ler(CHAVE_USUARIOS, []);
const normalizar = (email) => String(email || "").trim().toLowerCase();

/** A senha nunca é guardada em texto: só o SHA-256 dela, com o e-mail como sal. */
async function resumoDaSenha(email, senha) {
  const bytes = new TextEncoder().encode(`${normalizar(email)}:${senha}`);
  const digest = await window.crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function nomeAPartirDoEmail(email) {
  const base = normalizar(email).split("@")[0].replace(/[._-]+/g, " ").trim();
  return base.replace(/\b\p{L}/gu, (letra) => letra.toUpperCase()) || "Visitante";
}

const publico = ({ senha, ...resto }) => resto;

const auth = {
  hasToken: () => !!sessaoId(),

  async me() {
    const usuario = usuarios().find((u) => u.id === sessaoId());
    if (!usuario) throw erro("Sessão não encontrada", 401);
    return publico(usuario);
  },

  /** Cria a conta e já entra com ela. */
  async register({ email, password, full_name }) {
    const endereco = normalizar(email);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(endereco)) throw erro("Informe um e-mail válido.", 400);
    if (!password || password.length < 6) throw erro("A senha precisa ter ao menos 6 caracteres.", 400);
    const lista = usuarios();
    if (lista.some((u) => u.email === endereco)) throw erro("Já existe uma conta com este e-mail.", 409);
    const usuario = {
      id: novoId(),
      email: endereco,
      full_name: full_name?.trim() || nomeAPartirDoEmail(endereco),
      role: "user",
      created_date: new Date().toISOString(),
      senha: await resumoDaSenha(endereco, password),
    };
    gravar(CHAVE_USUARIOS, [...lista, usuario]);
    gravar(CHAVE_SESSAO, { userId: usuario.id });
    return publico(usuario);
  },

  async login(email, password) {
    const endereco = normalizar(email);
    const usuario = usuarios().find((u) => u.email === endereco);
    if (!usuario || !usuario.senha || usuario.senha !== (await resumoDaSenha(endereco, password))) {
      throw erro("E-mail ou senha inválidos.", 401);
    }
    gravar(CHAVE_SESSAO, { userId: usuario.id });
    return publico(usuario);
  },

  /**
   * Entra sem e-mail nem senha, com a conta de demonstração deste navegador
   * (criada na primeira vez e reaproveitada depois, para os dados não se perderem).
   */
  async entrarComoVisitante() {
    const lista = usuarios();
    let usuario = lista.find((u) => u.demonstracao);
    if (!usuario) {
      usuario = {
        id: novoId(),
        email: "",
        full_name: "Visitante",
        role: "user",
        demonstracao: true,
        created_date: new Date().toISOString(),
        senha: "",
      };
      gravar(CHAVE_USUARIOS, [...lista, usuario]);
    }
    gravar(CHAVE_SESSAO, { userId: usuario.id });
    return publico(usuario);
  },

  logout() {
    if (noNavegador) window.localStorage.removeItem(CHAVE_SESSAO);
  },

  /** Sem servidor de e-mail, a senha é trocada na hora, neste navegador. */
  async resetPassword({ email, newPassword }) {
    const endereco = normalizar(email);
    if (!newPassword || newPassword.length < 6) throw erro("A senha precisa ter ao menos 6 caracteres.", 400);
    const lista = usuarios();
    const indice = lista.findIndex((u) => u.email && u.email === endereco);
    if (indice < 0) throw erro("Não há conta com este e-mail neste navegador.", 404);
    lista[indice] = { ...lista[indice], senha: await resumoDaSenha(endereco, newPassword) };
    gravar(CHAVE_USUARIOS, lista);
  },
};

// ---------------------------------------------------------------- arquivos

const LIMITE_ARQUIVO = 1.5 * 1024 * 1024;

const arquivos = {
  /** Guarda o arquivo como data URL: ele vive no navegador junto com os outros dados. */
  enviar({ file }) {
    return new Promise((resolve, reject) => {
      if (file.size > LIMITE_ARQUIVO) return reject(erro("O arquivo precisa ter até 1,5 MB.", 413));
      const leitor = new FileReader();
      leitor.onload = () => resolve({ file_url: leitor.result });
      leitor.onerror = () => reject(erro("Não foi possível ler o arquivo.", 400));
      leitor.readAsDataURL(file);
    });
  },
};

/** Apaga tudo o que foi criado neste navegador e volta ao conteúdo inicial. */
function restaurarDemonstracao() {
  if (!noNavegador) return;
  for (const chave of [CHAVE_BANCO, CHAVE_USUARIOS, CHAVE_SESSAO]) window.localStorage.removeItem(chave);
}

export const api = { entities, auth, arquivos, restaurarDemonstracao };
