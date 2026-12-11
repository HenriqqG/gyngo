# Gyngô

Guia cultural e turístico de Goiânia com informações de acessibilidade, agenda de eventos,
roteiros temáticos, mural de necessidades e conversas com guias.

O app é um site estático (React + TanStack Router/Start em modo SPA, Tailwind). **Não há
servidor nem serviço externo de dados.**

## Como os dados funcionam

- O conteúdo inicial (locais, eventos, guias, roteiros, mural, avaliações) está em
  `src/data/seed.json`.
- Tudo o que a pessoa cria (conta, perfil, favoritos, pedidos, propostas, avaliações, conversas,
  logo) fica guardado no `localStorage` do navegador dela. Outra pessoa, ou outro navegador, não
  vê esses dados.
- A camada de dados é `src/api/client.js` (`api.entities`, `api.auth`, `api.arquivos`).
  `api.restaurarDemonstracao()` apaga o que foi criado e volta ao conteúdo inicial.
- `docs/entidades/` descreve os campos de cada entidade.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build e publicação

`npm run build` gera o site em `dist/client`. O workflow `.github/workflows/pages.yml` faz o
build e publica no GitHub Pages a cada push na `main`; o site fica em
`https://<usuário>.github.io/<repositório>/`. Para ativar: Settings → Pages → Source:
"GitHub Actions".
