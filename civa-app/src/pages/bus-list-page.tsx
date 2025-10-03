import { useEffect, useState } from "react";
import { fetchBusById, fetchBuses } from "../api/bus-api";
import BusDetailModal from "../components/buses/bus-detalle-modal";
import BusTable from "../components/buses/bus-table";
import { Bus } from "../interfaces/Bus.interface";
import { Pagination } from "../interfaces/pagination.interface";

export default function BusPage() {
  const [buses, setBuses] = useState<Pagination<Bus> | null>(null);
  const [page, setPage] = useState(0);
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const size = 5;

  useEffect(() => {
    fetchBuses(page, size).then(setBuses).catch(console.error);
  }, [page]);

  const handleShow = async (id: number) => {
    try {
      const bus = await fetchBusById(id);
      setSelectedBus(bus);
    } catch (err) {
      console.error("Error cargando detalle:", err);
    }
  };

  return (
    <main style={{ padding: 20 }}>
      <h1>Listado de Buses</h1>

      {buses ? (
        <>
          <BusTable buses={buses} onShow={handleShow} />
          <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
            <button disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
              Anterior
            </button>
            <span>
              Página {buses.pageInfo.pageNumber + 1} de {buses.totalPages}
            </span>
            <button
              disabled={page >= buses.totalPages - 1}
              onClick={() => setPage((p) => p + 1)}
            >
              Siguiente
            </button>
          </div>

          {selectedBus && (
            <BusDetailModal
              bus={selectedBus}
              onClose={() => setSelectedBus(null)}
            />
          )}
        </>
      ) : (
        <p>Cargando...</p>
      )}
    </main>
  );
}
