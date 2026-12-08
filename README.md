# Ngx Light Pagination

[![npm version](https://img.shields.io/npm/v/ngx-light-pagination)](https://www.npmjs.com/package/ngx-light-pagination) [![CI](https://github.com/argodeep/Ngx-Light-Pagination/actions/workflows/ci.yml/badge.svg)](https://github.com/argodeep/Ngx-Light-Pagination/actions/workflows/ci.yml) [![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/argodeep/Ngx-Light-Pagination/blob/master/LICENSE.md)

A lightweight, themeable pagination component for Angular, with no dependencies beyond Angular itself.

## Compatibility

| ngx-light-pagination | Angular |
| -------------------- | ------- |
| 2.x                  | 22      |
| 1.x                  | 8       |

## Features

- Previous, next and page select events.
- Shows up to five pages around the current one, or as many as you choose.
- Optional first/last buttons, item range summary and page size dropdown.
- Restyle with CSS custom properties.
- Black or white contrast color chosen automatically from your theme color.
- Standalone component, with an `NgModule` for module-based apps.
- Keyboard and screen reader friendly.

## Demo

![ngx-light-pagination-banner](https://raw.githubusercontent.com/argodeep/Ngx-Light-Pagination/master/ngx-light-pagination.png)

### [View Demo](https://argodeep.github.io/Ngx-Light-Pagination/)

## Install

```sh
npm install ngx-light-pagination
```

## Usage

```ts
import { Component } from '@angular/core';
import { NgxLightPaginationComponent, Pagination, PaginationEvent } from 'ngx-light-pagination';

@Component({
  selector: 'app-list',
  imports: [NgxLightPaginationComponent],
  template: `
    <ngx-light-pagination
      color="#260F4A"
      [paginationData]="paginationMeta"
      (onPageChange)="paginationEvents($event)"
    />
  `,
})
export class ListComponent {
  paginationMeta: Pagination = { perPageItem: 5, totalItem: 50, currentPage: 3 };

  paginationEvents(event: PaginationEvent) {
    // e.g. { type: 'Next Page', data: 4 }
  }
}
```

Module-based apps can add `NgxLightPaginationModule` to `imports` instead.

## API

| Binding          | Description                                                                        |
| ---------------- | ---------------------------------------------------------------------------------- |
| `color`          | Theme color as `#rgb` or `#rrggbb`. Defaults to black.                             |
| `paginationData` | `{ perPageItem, totalItem, currentPage }`. The component updates `currentPage`.    |
| `onPageChange`   | Emits `{ type, data }`: `'First Page'`, `'Previous Page'`, `'Next Page'`, `'Last Page'` or `'Page Select'`, plus the page number. |
| `maxVisiblePages` | Page numbers shown at once. Defaults to 5. |
| `showFirstLast`  | Adds first and last page buttons. |
| `showSummary`    | Shows the item range, e.g. `11–15 of 50`. |
| `pageSizeOptions` | Adds an items per page dropdown, e.g. `[10, 20, 50]`. |
| `onPageSizeChange` | Emits the new page size. The component sets `perPageItem` and returns to page 1; `onPageChange` does not fire, so reload your data here too. |
| `disabled`       | Blocks all controls, e.g. while loading. |

The page count is calculated from `totalItem` and `perPageItem`, so `totalPage` is optional.

## Styling

```css
ngx-light-pagination {
  --nlp-size: 32px;
  --nlp-radius: 50%;
  --nlp-font-size: 13px;
  --nlp-font-family: system-ui, sans-serif;
}
```

## Upgrading from 1.x

- Angular 22 is required. Stay on `ngx-light-pagination@1` for older versions.
- The controls are now `<button>` elements inside a `<nav>`. Update any custom CSS or tests that target the old `div`s.
- `paginationData.paginationLength` is no longer written.
- Selecting the current page no longer emits `onPageChange`.

## Development

Requires Node 22.22.3+, 24.15+ or 26+.

```sh
npm install
npm start        # demo app
npm test         # library unit tests
npm run build    # library into dist/, demo into docs/
```

To release, update the version in `projects/ngx-light-pagination/package.json` and `CHANGELOG.md`, merge to `master`, then publish a GitHub release tagged `v<version>`. The publish workflow sends it to npm.

## Changelog

See [CHANGELOG.md](https://github.com/argodeep/Ngx-Light-Pagination/blob/master/CHANGELOG.md).

## Further help

To get more help [Open Issue](https://github.com/argodeep/Ngx-Light-Pagination/issues/new/choose).
