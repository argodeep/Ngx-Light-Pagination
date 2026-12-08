import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgxLightPaginationComponent } from './ngx-light-pagination.component';
import { Pagination, PaginationEvent } from './pagination.model';

describe('NgxLightPaginationComponent', () => {
  let fixture: ComponentFixture<NgxLightPaginationComponent>;
  let events: PaginationEvent[];

  async function render(data?: Pagination, color?: string) {
    fixture = TestBed.createComponent(NgxLightPaginationComponent);
    fixture.componentRef.setInput('paginationData', data);
    fixture.componentRef.setInput('color', color);
    events = [];
    fixture.componentInstance.onPageChange.subscribe((e) => events.push(e));
    await fixture.whenStable();
  }

  const buttons = (): HTMLButtonElement[] => [...fixture.nativeElement.querySelectorAll('button')];
  const pages = () => buttons().slice(1, -1).map((b) => Number(b.textContent));
  const arrow = (name: 'Previous' | 'Next'): HTMLButtonElement =>
    fixture.nativeElement.querySelector(`[aria-label="${name} page"]`);

  async function click(button: HTMLButtonElement) {
    button.click();
    await fixture.whenStable();
  }

  it.each([
    [1, [1, 2, 3, 4, 5]],
    [3, [1, 2, 3, 4, 5]],
    [6, [4, 5, 6, 7, 8]],
    [10, [6, 7, 8, 9, 10]],
  ])('shows a five page window for page %i', async (currentPage, expected) => {
    await render({ perPageItem: 5, totalItem: 50, currentPage });
    expect(pages()).toEqual(expected);
  });

  it('shows only the pages that exist', async () => {
    await render({ perPageItem: 5, totalItem: 8, currentPage: 1 });
    expect(pages()).toEqual([1, 2]);
  });

  it.each([
    ['no data', undefined],
    ['no items', { perPageItem: 5, totalItem: 0, currentPage: 1 }],
    ['a zero page size', { perPageItem: 0, totalItem: 50, currentPage: 1 }],
  ])('renders nothing with %s', async (_, data) => {
    await render(data);
    expect(buttons()).toEqual([]);
  });

  it('updates the host object and emits an event for each move', async () => {
    const data = { perPageItem: 5, totalItem: 50, currentPage: 3 };
    await render(data);

    await click(arrow('Next'));
    await click(arrow('Previous'));
    await click(buttons()[5]);

    expect(events).toEqual([
      { type: 'Next Page', data: 4 },
      { type: 'Previous Page', data: 3 },
      { type: 'Page Select', data: 5 },
    ]);
    expect(data.currentPage).toBe(5);
  });

  it('disables the arrows at either end, ignoring a stale totalPage', async () => {
    await render({ perPageItem: 5, totalItem: 10, currentPage: 2, totalPage: 99 });
    expect(arrow('Next').disabled).toBe(true);
    expect(arrow('Previous').disabled).toBe(false);
  });

  it('picks up in-place changes to the data object', async () => {
    const data = { perPageItem: 5, totalItem: 50, currentPage: 1 };
    await render(data);

    data.totalItem = 10;
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();

    expect(pages()).toEqual([1, 2]);
  });

  it('highlights the last page when currentPage is past the end', async () => {
    await render({ perPageItem: 5, totalItem: 50, currentPage: 20 });
    expect(fixture.nativeElement.querySelector('[aria-current]')?.textContent.trim()).toBe('10');
    await click(arrow('Previous'));
    expect(events).toEqual([{ type: 'Previous Page', data: 9 }]);
  });

  it('treats a string currentPage, such as a query parameter, as a number', async () => {
    await render({ perPageItem: 5, totalItem: 50, currentPage: '3' as unknown as number });
    await click(arrow('Next'));
    expect(events).toEqual([{ type: 'Next Page', data: 4 }]);
  });

  it('shows whole page numbers for a fractional currentPage', async () => {
    await render({ perPageItem: 5, totalItem: 50, currentPage: 6.5 });
    expect(pages()).toEqual([4, 5, 6, 7, 8]);
  });

  it('renders nothing when both counts are negative', async () => {
    await render({ perPageItem: -5, totalItem: -50, currentPage: 1 });
    expect(buttons()).toEqual([]);
  });

  it('does not emit when the current page is selected again', async () => {
    await render({ perPageItem: 5, totalItem: 50, currentPage: 3 });
    await click(buttons()[3]);
    expect(events).toEqual([]);
  });

  it.each([
    ['#fff', '#000000'],
    ['#260F4A', '#FFFFFF'],
    ['red', '#FFFFFF'],
    ['#zzz', '#FFFFFF'],
    ['', '#FFFFFF'],
  ])('picks a readable contrast color for "%s"', async (color, contrast) => {
    await render({ perPageItem: 5, totalItem: 50, currentPage: 1 }, color);
    expect(fixture.componentInstance.contrastColor).toBe(contrast);
  });

  describe('optional features', () => {
    const data = (currentPage = 3) => ({ perPageItem: 5, totalItem: 48, currentPage });
    const select = (): HTMLSelectElement => fixture.nativeElement.querySelector('select');
    const named = (label: string): HTMLButtonElement =>
      fixture.nativeElement.querySelector(`[aria-label="${label}"]`);

    async function set(name: string, value: unknown) {
      fixture.componentRef.setInput(name, value);
      await fixture.whenStable();
    }

    it('are all off by default', async () => {
      await render(data());
      expect(buttons().length).toBe(7);
      expect(select()).toBeNull();
      expect(fixture.nativeElement.querySelector('.summary')).toBeNull();
    });

    it('limits the window to maxVisiblePages', async () => {
      await render(data(6));
      await set('maxVisiblePages', '3');
      expect(fixture.nativeElement.querySelectorAll('.page').length).toBe(3);
    });

    it('jumps to the first and last page', async () => {
      await render(data());
      await set('showFirstLast', '');
      await click(named('Last page'));
      await click(named('First page'));
      expect(events).toEqual([
        { type: 'Last Page', data: 10 },
        { type: 'First Page', data: 1 },
      ]);
    });

    it('summarises the item range, including a short last page', async () => {
      await render(data(10));
      await set('showSummary', true);
      expect(fixture.nativeElement.querySelector('.summary').textContent).toBe('46\u201348 of 48');
    });

    it('changes the page size and returns to page 1', async () => {
      const host = { ...data(), totalPage: 10 };
      await render(host);
      const sizes: number[] = [];
      fixture.componentInstance.onPageSizeChange.subscribe((size) => sizes.push(size));
      await set('pageSizeOptions', [10, 20]);
      expect(select().value).toBe('5');

      select().value = '20';
      select().dispatchEvent(new Event('change'));
      await fixture.whenStable();

      expect(sizes).toEqual([20]);
      expect(host).toEqual({ perPageItem: 20, totalItem: 48, currentPage: 1, totalPage: 3 });
      expect(select().value).toBe('20');
    });

    it('blocks every control while disabled', async () => {
      await render(data());
      await set('showFirstLast', true);
      await set('pageSizeOptions', [10]);
      await set('disabled', true);
      expect(buttons().every((b) => b.disabled)).toBe(true);
      expect(select().disabled).toBe(true);
      fixture.componentInstance.next();
      expect(events).toEqual([]);
    });
  });
});
