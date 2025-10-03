import { Marca } from "./Marca.interface";

export interface Bus {
  busId: number;
  numeroBus: number;
  placa: string;
  fechaCreacion: string;
  caracteristicas?: string;
  marca: Marca;
  active: boolean;
}
