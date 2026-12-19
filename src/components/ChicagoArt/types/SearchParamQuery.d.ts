export interface SearchParamQuery {
  q: string;
  fields: string[];
  limit: number;
  page: number;
  query?: object;
}
