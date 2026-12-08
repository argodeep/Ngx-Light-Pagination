import {
  ChangeDetectionStrategy,
  Component,
  DoCheck,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
  numberAttribute,
} from '@angular/core';
import { Pagination, PaginationEvent } from './pagination.model';
import {
  clampPage,
  getContrastColor,
  getTotalPages,
  getVisiblePages,
  isHexColor,
} from './pagination.utils';

@Component({
  selector: 'ngx-light-pagination',
  templateUrl: './ngx-light-pagination.component.html',
  styleUrl: './ngx-light-pagination.component.scss',
  // `paginationData` may be mutated in place by the host, which OnPush would not see.
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class NgxLightPaginationComponent implements DoCheck {
  /** Theme color as `#rgb` or `#rrggbb`. Anything else falls back to black. */
  @Input() color?: string;
  @Input() paginationData?: Pagination;
  /** How many page numbers to show at once. */
  @Input({ transform: numberAttribute }) maxVisiblePages = 5;
  /** Adds buttons that jump to the first and last page. */
  @Input({ transform: booleanAttribute }) showFirstLast = false;
  /** Shows the item range, e.g. "11–15 of 50". */
  @Input({ transform: booleanAttribute }) showSummary = false;
  /** Adds an "items per page" dropdown with these choices. */
  @Input() pageSizeOptions?: readonly number[];
  /** Blocks all controls, e.g. while the next page is loading. */
  @Input({ transform: booleanAttribute }) disabled = false;
  @Output() readonly onPageChange = new EventEmitter<PaginationEvent>();
  /** Emits the new page size. The component also returns to page 1. */
  @Output() readonly onPageSizeChange = new EventEmitter<number>();

  pages: number[] = [];
  totalPages = 0;
  activePage = 1;
  sizeOptions: number[] = [];

  get themeColor(): string {
    return isHexColor(this.color) ? this.color : '#000000';
  }

  get contrastColor(): string {
    return getContrastColor(this.themeColor);
  }

  get summary(): string {
    const { perPageItem = 0, totalItem = 0 } = this.paginationData ?? {};
    const first = (this.activePage - 1) * perPageItem + 1;
    const last = Math.min(this.activePage * perPageItem, totalItem);
    return `${first}\u2013${last} of ${totalItem}`;
  }

  ngDoCheck(): void {
    const data = this.paginationData;
    this.totalPages = data ? getTotalPages(data.totalItem, data.perPageItem) : 0;
    this.activePage = clampPage(data?.currentPage ?? 1, this.totalPages);
    this.pages = getVisiblePages(this.activePage, this.totalPages, this.maxVisiblePages);
    this.sizeOptions = this.getSizeOptions();
  }

  first(): void {
    this.goTo(1, 'First Page');
  }

  previous(): void {
    this.goTo(this.activePage - 1, 'Previous Page');
  }

  next(): void {
    this.goTo(this.activePage + 1, 'Next Page');
  }

  last(): void {
    this.goTo(this.totalPages, 'Last Page');
  }

  changePage(page: number): void {
    this.goTo(page, 'Page Select');
  }

  changePageSize(value: string): void {
    const data = this.paginationData;
    const size = Number(value);
    if (!data || this.disabled || !(size > 0) || size === data.perPageItem) {
      return;
    }
    data.perPageItem = size;
    data.currentPage = 1;
    if (data.totalPage !== undefined) {
      data.totalPage = getTotalPages(data.totalItem, size);
    }
    this.onPageSizeChange.emit(size);
  }

  private goTo(page: number, type: PaginationEvent['type']): void {
    const outOfRange = page < 1 || page > this.totalPages;
    if (!this.paginationData || this.disabled || outOfRange || page === this.activePage) {
      return;
    }
    this.paginationData.currentPage = page;
    this.activePage = page;
    this.onPageChange.emit({ type, data: page });
  }

  /** The configured sizes, plus the one in use so the dropdown never misreports it. */
  private getSizeOptions(): number[] {
    if (!this.pageSizeOptions?.length || !this.paginationData) {
      return [];
    }
    const sizes = [...this.pageSizeOptions, this.paginationData.perPageItem];
    return [...new Set(sizes.filter((size) => size > 0))].sort((a, b) => a - b);
  }
}
