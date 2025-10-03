const BASE = process.env.API_BASE_URL || "http://localhost:8080";
const TOKEN = process.env.TOKEN|| "jwtsecreto";

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${TOKEN}`,
};

export async function fetchBuses(
  page = 0,
  size = 10,
  sortBy = "busId",
  direction = "asc"
) {
  const url = `${BASE}/bus?page=${page}&size=${size}&sortBy=${encodeURIComponent(
    sortBy
  )}&direction=${encodeURIComponent(direction)}`;
  const resp = await fetch(url, { headers });
  if (!resp.ok)
    throw new Error(`Error fetching buses: ${resp.status} ${resp.statusText}`);
  return resp.json();
}

export async function fetchBusById(id: number) {
  const url = `${BASE}/bus/${id}`;
  const resp = await fetch(url, { headers });
  if (!resp.ok) throw new Error(`Error fetching bus ${id}: ${resp.status}`);
  return resp.json();
}
