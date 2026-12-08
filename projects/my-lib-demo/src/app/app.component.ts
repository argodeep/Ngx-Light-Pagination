import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxLightPaginationComponent, PaginationEvent } from 'ngx-light-pagination';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgxLightPaginationComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  themeColor = '#260F4A';
  readonly swatches = ['#260F4A', '#0F766E', '#1D4ED8', '#B91C1C', '#111827'];
  paginationMeta = {
    perPageItem: 10,
    totalItem: 195,
    currentPage: 3,
  };
  paginationEvent = 'Use the controls above';
  maxVisiblePages = 5;
  showFirstLast = true;
  showSummary = true;
  showPageSize = true;
  disabled = false;
  rounded = false;
  readonly pageSizeOptions = [10, 20, 50];

  get totalPages(): number {
    return Math.ceil(this.paginationMeta.totalItem / this.paginationMeta.perPageItem) || 0;
  }

  /** The template a user would write to get the current preview. */
  get snippet(): string {
    const attributes = [
      `color="${this.themeColor}"`,
      '[paginationData]="paginationMeta"',
      this.maxVisiblePages !== 5 && `[maxVisiblePages]="${this.maxVisiblePages}"`,
      this.showFirstLast && 'showFirstLast',
      this.showSummary && 'showSummary',
      this.showPageSize && `[pageSizeOptions]="[${this.pageSizeOptions.join(', ')}]"`,
      this.disabled && 'disabled',
      '(onPageChange)="load($event.data)"',
      this.showPageSize && '(onPageSizeChange)="load(1)"',
    ].filter(Boolean);
    const element = `<ngx-light-pagination\n  ${attributes.join('\n  ')}\n/>`;
    return this.rounded
      ? `${element}\n\n/* CSS */\nngx-light-pagination {\n  --nlp-radius: 50%;\n}`
      : element;
  }

  resetPage(): void {
    this.paginationMeta.currentPage = 1;
  }

  onPage(event: PaginationEvent): void {
    this.paginationEvent = `onPageChange: { type: '${event.type}', data: ${event.data} }`;
  }

  onPageSize(size: number): void {
    this.paginationEvent = `onPageSizeChange: ${size}`;
  }
}
