import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

export async function listRecords(entity, query = {}, options = {}) {
  const res = await base44.entities[entity].filter(query, options);
  return Array.isArray(res) ? res : res?.items ?? [];
}

export function useCollection(entity, query = {}, options = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const key = JSON.stringify([query, options]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await listRecords(entity, query, options));
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [entity, key]);

  useEffect(() => {
    load();
  }, [load]);

  return { items, loading, reload: load };
}

export function useRecord(entity, id) {
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [versao, setVersao] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    base44.entities[entity]
      .get(id)
      .then((r) => active && setRecord(r))
      .catch(() => active && setRecord(null))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [entity, id, versao]);

  const reload = () => setVersao((v) => v + 1);

  return { record, loading, reload };
}