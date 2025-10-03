import { Bus } from "../../interfaces/Bus.interface";
import { Pagination } from "../../interfaces/pagination.interface";

type Props = {
  buses: Pagination<Bus>;
  onShow: (id: number) => void;
};

export default function BusTable({ buses, onShow }: Props) {
  return (
    <div
      style={{
        margin: "20px",
        padding: "20px",
        background: "#f9fafb",
        borderRadius: "10px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <thead>
          <tr
            style={{
              background: "#4f46e5",
              color: "#fff",
              textAlign: "left",
            }}
          >
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Número</th>
            <th style={thStyle}>Placa</th>
            <th style={thStyle}>Marca</th>
            <th style={thStyle}>Activo</th>
            <th style={thStyle}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {buses.items.map((b, idx) => (
            <tr
              key={b.busId}
              style={{
                background: idx % 2 === 0 ? "#f3f4f6" : "#fff",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#e0e7ff")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background =
                  idx % 2 === 0 ? "#f3f4f6" : "#fff")
              }
            >
              <td style={tdStyle}>{b.busId}</td>
              <td style={tdStyle}>{b.numeroBus}</td>
              <td style={tdStyle}>{b.placa}</td>
              <td style={tdStyle}>{b.marca?.nombre}</td>

              <td style={tdStyle}>{b.active ? "SI" : "NO"}</td>
              <td style={tdStyle}>
                <button onClick={() => onShow(b.busId)} style={btnStyle}>
                  Ver
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div
        style={{
          marginTop: "10px",
          fontSize: "14px",
          color: "#555",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>
          Página {buses.pageInfo.pageNumber + 1} de {buses.totalPages}
        </span>
        <span>Total registros: {buses.totalItems}</span>
      </div>
    </div>
  );
}

const thStyle: React.CSSProperties = {
  padding: "10px",
  fontWeight: "bold",
  fontSize: "14px",
};

const tdStyle: React.CSSProperties = {
  padding: "10px",
  fontSize: "14px",
  color: "#333",
};

const btnStyle: React.CSSProperties = {
  padding: "6px 12px",
  background: "#4f46e5",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};
