# Changelog

## 2.0.1 - 2026-12-09

- Updated the README with a screenshot, a server-side loading example and a full API reference. No code changes.

## 2.0.0 - 2026-12-09

### Breaking changes

- Requires Angular 22. Stay on `ngx-light-pagination@1` for Angular 8.
- The controls are now `<button>` elements inside a `<nav>`. Custom CSS or tests that target the old `div`s need updating.
- `paginationData.paginationLength` is no longer written.
- Selecting the current page no longer emits `onPageChange`.

### Added

- Standalone component. `NgxLightPaginationModule` still works.
- `maxVisiblePages`, `showFirstLast`, `showSummary`, `pageSizeOptions` and `disabled` inputs.
- `onPageSizeChange` output, and `First Page` and `Last Page` event types.
- Styling through the `--nlp-size`, `--nlp-radius`, `--nlp-font-size` and `--nlp-font-family` CSS custom properties.
- Exported `Pagination` and `PaginationEvent` types.
- Keyboard and screen reader support.

### Fixed

- Invalid colors or missing pagination data could throw an error.
- A stale `totalPage` could let Next go past the last page.
- A string, fractional or out-of-range `currentPage` produced wrong page numbers or no highlighted page.
- Negative counts still showed pagination.

## 1.0.10 - 2019-11-18

- Fixed the number of page buttons when there are fewer than five pages.

## 1.0.9 - 2019-11-18

- Adjusted the arrow icon size and spacing.

## 1.0.8 - 2019-11-18

- Fixed the layout of the arrow buttons.

## 1.0.7 - 2019-11-18

- Fixed the duplicate `BrowserModule` import error by using `CommonModule`.

## 1.0.6 - 2019-11-18

- Documentation updates.

## 1.0.5 - 2019-10-24

- Restored the package metadata missing from 1.0.4.

## 1.0.4 - 2019-10-24

- Added the license file to the package.

## 1.0.3 - 2019-10-23

- Documentation updates.

## 1.0.2 - 2019-10-23

- Added README badges and search keywords.

## 1.0.1 - 2019-10-23

- Documented `tslib` as a dependency.

## 1.0.0 - 2019-10-23

- First release.
