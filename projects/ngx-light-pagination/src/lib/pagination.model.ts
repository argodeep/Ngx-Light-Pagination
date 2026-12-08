export interface Pagination {
  perPageItem: number;
  totalItem: number;
  currentPage: number;
  /** Optional: the page count is derived from `totalItem` and `perPageItem`. */
  totalPage?: number;
  /** @deprecated No longer read or written by the component. */
  paginationLength?: number;
}

export interface PaginationEvent {
  type: 'First Page' | 'Previous Page' | 'Next Page' | 'Last Page' | 'Page Select';
  /** The page number the user moved to. */
  data: number;
}
