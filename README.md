# Ngx Light Pagination

[![npm version](https://img.shields.io/npm/v/ngx-light-pagination)](https://www.npmjs.com/package/ngx-light-pagination) [![CI](https://github.com/argodeep/Ngx-Light-Pagination/actions/workflows/ci.yml/badge.svg)](https://github.com/argodeep/Ngx-Light-Pagination/actions/workflows/ci.yml) [![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/argodeep/Ngx-Light-Pagination/blob/master/LICENSE.md)

A lightweight, themeable pagination component for Angular, with no dependencies beyond Angular itself.

**[Live demo](https://argodeep.github.io/Ngx-Light-Pagination/)**

![Pagination with item summary, first and last buttons and page size dropdown](https://raw.githubusercontent.com/argodeep/Ngx-Light-Pagination/master/ngx-light-pagination-features.png)

## Features

- Previous, next and page select events.
- Shows up to five pages around the current one, or as many as you choose.
- Optional first/last buttons, item range summary and page size dropdown.
- Black or white contrast color chosen automatically from your theme color.
- Restyle with CSS custom properties.
- Standalone component, with an `NgModule` for module-based apps.
- Keyboard and screen reader friendly.

## Install

```sh
npm install ngx-light-pagination
```

| ngx-light-pagination | Angular |
| -------------------- | ------- |
| 2.x                  | 22      |
| 1.x                  | 8       |

For Angular 8, install `ngx-light-pagination@1`.

## Quick start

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
      (onPageChange)="onPageChange($event)"
    />
  `,
})
export class ListComponent {
  paginationMeta: Pagination = { perPageItem: 10, totalItem: 195, currentPage: 1 };

  onPageChange(event: PaginationEvent) {
    console.log(event.type, event.data); // e.g. 'Next Page' 2
  }
}
```

Module-based apps can add `NgxLightPaginationModule` to `imports` instead.

## Loading data from a server

This example needs `HttpClient`.

```ts
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { NgxLightPaginationComponent, Pagination } from 'ngx-light-pagination';
import { finalize } from 'rxjs';

interface User {
  id: number;
  name: string;
}

@Component({
  selector: 'app-users',
  imports: [NgxLightPaginationComponent],
  template: `
    <ul>
      @for (user of users(); track user.id) {
        <li>{{ user.name }}</li>
      }
    </ul>

    <ngx-light-pagination
      showSummary
      [paginationData]="meta()"
      [pageSizeOptions]="[10, 20, 50]"
      [disabled]="loading()"
      (onPageChange)="load()"
      (onPageSizeChange)="load()"
    />
  `,
})
export class UsersComponent {
  private readonly http = inject(HttpClient);
  readonly users = signal<User[]>([]);
  readonly loading = signal(false);
  readonly meta = signal<Pagination>({ perPageItem: 10, totalItem: 0, currentPage: 1 });

  constructor() {
    this.load();
  }

  load() {
    // The component has already updated currentPage and perPageItem.
    const { currentPage, perPageItem } = this.meta();
    this.loading.set(true);
    this.http
      .get<{ items: User[]; total: number }>('/api/users', {
        params: { page: currentPage, limit: perPageItem },
      })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe(({ items, total }) => {
        this.users.set(items);
        this.meta.update((meta) => ({ ...meta, totalItem: total }));
      });
  }
}
```

## API

### Inputs

| Input             | Type                | Default | Description |
| ----------------- | ------------------- | ------- | ----------- |
| `paginationData`  | `Pagination`        |         | The data to paginate. Nothing is shown until there is at least one page. |
| `color`           | `string`            | black   | Theme color as `#rgb` or `#rrggbb`. Other values fall back to black. |
| `maxVisiblePages` | `number`            | `5`     | Page numbers shown at once. |
| `showFirstLast`   | `boolean`           | `false` | Adds first and last page buttons. |
| `showSummary`     | `boolean`           | `false` | Shows the item range, e.g. `11–20 of 195`. |
| `pageSizeOptions` | `readonly number[]` |         | Adds an items per page dropdown. The size in use is always listed. |
| `disabled`        | `boolean`           | `false` | Blocks all controls, e.g. while loading. |

### Outputs

| Output             | Emits             | When |
| ------------------ | ----------------- | ---- |
| `onPageChange`     | `PaginationEvent` | The user moves to another page. |
| `onPageSizeChange` | `number`          | The user picks another page size. The component sets `perPageItem` and returns to page 1. `onPageChange` does not fire, so reload your data here too. |

### Types

```ts
interface Pagination {
  perPageItem: number;
  totalItem: number;
  currentPage: number; // updated by the component
  totalPage?: number; // optional: the page count is calculated for you
}

interface PaginationEvent {
  type: 'First Page' | 'Previous Page' | 'Next Page' | 'Last Page' | 'Page Select';
  data: number; // the new page number
}
```

## Styling

| Property            | Default                    | Controls |
| ------------------- | -------------------------- | -------- |
| `--nlp-size`        | `24px`                     | Size of the page buttons. |
| `--nlp-radius`      | `4px`                      | Corner rounding. |
| `--nlp-font-size`   | `14px`                     | Text size. |
| `--nlp-font-family` | `'Montserrat', sans-serif` | Font. The component does not load Montserrat itself. |

```css
ngx-light-pagination {
  --nlp-size: 32px;
  --nlp-radius: 50%;
}
```

## Upgrading from 1.x

- Angular 22 is required.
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

GitHub Pages serves `docs/`, so commit the rebuilt folder when you change the demo.

### Releasing

1. Update the version in `projects/ngx-light-pagination/package.json` and add it to `CHANGELOG.md`.
2. Merge to `master`.
3. Publish a GitHub release tagged `v<version>`.

The [publish workflow](.github/workflows/publish.yml) sends it to npm using trusted publishing, so no token is needed. To retry a failed publish, run the workflow manually from `master`.

## Changelog

See [CHANGELOG.md](https://github.com/argodeep/Ngx-Light-Pagination/blob/master/CHANGELOG.md).

## Help

[Open an issue](https://github.com/argodeep/Ngx-Light-Pagination/issues/new/choose).

## License

[MIT](https://github.com/argodeep/Ngx-Light-Pagination/blob/master/LICENSE.md)
