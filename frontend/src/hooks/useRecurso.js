import { useCallback, useEffect, useState } from "react";
import { actualizar, crear, eliminar, listar } from "../services/api.js";

// Custom hook que gestiona el listado de un recurso y sus operaciones CRUD.
// Se usa igual para casos, agentes y pruebas: useRecurso("casos")
export function useRecurso(recurso) {
  const [items, setItems] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [recargar, setRecargar] = useState(0);

  // GET: pide los datos al montar, al cambiar de recurso y al pulsar "Reintentar"
  useEffect(() => {
    let cancelado = false;

    const cargar = async () => {
      setCargando(true);
      setError(null);
      try {
        const datos = await listar(recurso);
        if (!cancelado) setItems(datos);
      } catch (err) {
        if (!cancelado) setError(err.message);
      } finally {
        if (!cancelado) setCargando(false);
      }
    };
    cargar();

    // Si el componente se desmonta antes de que llegue la respuesta, se ignora
    return () => {
      cancelado = true;
    };
  }, [recurso, recargar]);

  const reintentar = useCallback(() => setRecargar((n) => n + 1), []);

  // POST: el elemento que devuelve la API se añade al listado
  const crearItem = useCallback(
    async (datos) => {
      const nuevo = await crear(recurso, datos);
      setItems((anteriores) => [...anteriores, nuevo]);
      return nuevo;
    },
    [recurso],
  );

  // PUT: se sustituye el elemento por la versión que devuelve la API
  const actualizarItem = useCallback(
    async (id, datos) => {
      const actualizado = await actualizar(recurso, id, datos);
      setItems((anteriores) => anteriores.map((item) => (item._id === id ? actualizado : item)));
      return actualizado;
    },
    [recurso],
  );

  // DELETE: si la API confirma el borrado, se quita del listado
  const eliminarItem = useCallback(
    async (id) => {
      await eliminar(recurso, id);
      setItems((anteriores) => anteriores.filter((item) => item._id !== id));
    },
    [recurso],
  );

  return { items, cargando, error, reintentar, crearItem, actualizarItem, eliminarItem };
}
