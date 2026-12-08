const DEFAULT_VISIBLE_PAGES = 5;
const HEX_COLOR = /^#(?:[0-9a-f]{3}){1,2}$/i;

export function getTotalPages(totalItem: number, perPageItem: number): number {
  const total = Math.ceil(totalItem / perPageItem);
  return perPageItem > 0 && Number.isFinite(total) && total > 0 ? total : 0;
}

/** The current page as a whole number within range, whatever the host passed in. */
export function clampPage(page: number, totalPages: number): number {
  const whole = Math.trunc(Number(page)) || 1;
  return Math.max(1, Math.min(whole, totalPages));
}

/** Up to `maxPages` consecutive pages, centred on the current one where possible. */
export function getVisiblePages(
  currentPage: number,
  totalPages: number,
  maxPages = DEFAULT_VISIBLE_PAGES,
): number[] {
  const limit = Math.trunc(maxPages) >= 1 ? Math.trunc(maxPages) : DEFAULT_VISIBLE_PAGES;
  const length = Math.min(totalPages, limit);
  const centred = currentPage - Math.floor(length / 2);
  const start = Math.max(1, Math.min(centred, totalPages - length + 1));
  return Array.from({ length }, (_, i) => start + i);
}

export function isHexColor(color: string | undefined): color is string {
  return !!color && HEX_COLOR.test(color);
}

/** Black or white, whichever reads better on the given hex color. */
export function getContrastColor(color: string): string {
  let hex = color.slice(1);
  if (hex.length === 3) {
    hex = [...hex].map((c) => c + c).join('');
  }
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 186 ? '#000000' : '#FFFFFF';
}
