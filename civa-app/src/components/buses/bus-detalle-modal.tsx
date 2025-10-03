import { Bus } from "../../interfaces/Bus.interface";

type Props = {
  bus: Bus;
  onClose: () => void;
};

export default function BusDetailModal({ bus, onClose }: Props) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 10,
          width: "400px",
          maxWidth: "90%",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
          animation: "fadeIn 0.3s ease-in-out",
        }}
      >
        <h2>Detalles del Bus</h2>
        <p><b>ID:</b> {bus.busId}</p>
        <p><b>Número de Bus:</b> {bus.numeroBus}</p>
        <p><b>Placa:</b> {bus.placa}</p>
        <p><b>Fecha Creación:</b> {bus.fechaCreacion}</p>
        <p><b>Características:</b> {bus.caracteristicas ?? "N/A"}</p>
        <p><b>Marca:</b> {bus.marca?.nombre}</p>
        <p><b>Activo:</b> {bus.active ? "Sí" : "No"}</p>

        <button
          style={{
            marginTop: 15,
            padding: "8px 14px",
            border: "none",
            borderRadius: 6,
            background: "#007bff",
            color: "white",
            cursor: "pointer",
          }}
          onClick={onClose}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
