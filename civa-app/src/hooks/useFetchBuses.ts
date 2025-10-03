import { useEffect, useState } from "react";
import { fetchBuses } from "../api/bus-api";

import { Bus } from "../interfaces/Bus.interface";
import { Pagination } from "../interfaces/pagination.interface";

export function useFetchBuses(page: number, size: number) {
  const [data, setData] = useState<Pagination<Bus> | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchBuses(page, size)
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch((e) => {
        if (!cancelled) setError(String(e));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, size]);

  return { data, loading, error };
}
