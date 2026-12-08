import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxLightPaginationComponent, PaginationEvent } from 'ngx-light-pagination';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgxLightPaginationComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  themeColor = '#260F4A';
  paginationMeta = {
    perPageItem: 5,
    totalItem: 50,
    currentPage: 3,
    totalPage: 10,
  };
  paginationEvent?: PaginationEvent;
  maxVisiblePages = 5;
  showFirstLast = true;
  showSummary = true;
  disabled = false;
  readonly pageSizeOptions = [5, 10, 20];

  logicHandler(): void {
    const meta = this.paginationMeta;
    // A cleared input is null, which must not overwrite the page size.
    if (meta.totalItem && meta.perPageItem > meta.totalItem) {
      meta.perPageItem = meta.totalItem;
    }
    meta.totalPage = Math.ceil(meta.totalItem / meta.perPageItem) || 0;
    meta.currentPage = 1;
  }

  paginationEvents(event: PaginationEvent): void {
    this.paginationEvent = event;
  }
}
