import { PageInfo } from "./page-info.interface";

export type Pagination<T> = {
  items: T[];
  pageInfo: PageInfo;
  totalPages: number;
  totalItems: number;
  numeroItems: number;
};