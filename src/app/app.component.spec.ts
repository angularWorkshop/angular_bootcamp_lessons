import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { ProductService } from './product.service';

function getText(el: HTMLElement, testId: string): string {
  const target = el.querySelector(`[data-testid="${testId}"]`);
  return target ? target.textContent!.trim() : '';
}

async function clickAndSettle(fixture: ComponentFixture<any>, testId: string): Promise<void> {
  const el = fixture.nativeElement.querySelector(`[data-testid="${testId}"]`);
  el?.click();
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
}

describe('Exercise 29.3 — resource() for Data Loading', () => {
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [ProductService],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
  });

  it('should create the app component', () => {
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the title "Product Viewer"', () => {
    fixture.detectChanges();
    expect(getText(fixture.nativeElement, 'title')).toBe('Product Viewer');
  });

  it('should render 3 product buttons', () => {
    fixture.detectChanges();
    for (const id of [1, 2, 3]) {
      const btn = fixture.nativeElement.querySelector(`[data-testid="product-btn-${id}"]`);
      expect(btn).toBeTruthy();
    }
  });

  it('should highlight first product as active', () => {
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('[data-testid="product-btn-1"]');
    expect(btn?.classList.contains('active')).toBe(true);
  });

  it('should load first product data', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(getText(fixture.nativeElement, 'product-name')).toBe('Laptop Pro');
    expect(getText(fixture.nativeElement, 'product-price')).toBe('Price: $1299');
  });

  it('should show product description', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(getText(fixture.nativeElement, 'product-description')).toBe('High-performance laptop');
  });

  it('should load different product when button clicked', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    await clickAndSettle(fixture, 'product-btn-2');

    expect(getText(fixture.nativeElement, 'product-name')).toBe('Wireless Mouse');
    expect(getText(fixture.nativeElement, 'product-price')).toBe('Price: $49');
  });

  it('should update active button when switching', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    await clickAndSettle(fixture, 'product-btn-3');

    const btn1 = fixture.nativeElement.querySelector('[data-testid="product-btn-1"]');
    const btn3 = fixture.nativeElement.querySelector('[data-testid="product-btn-3"]');
    expect(btn1?.classList.contains('active')).toBe(false);
    expect(btn3?.classList.contains('active')).toBe(true);
  });

  it('should render reload button', () => {
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('[data-testid="reload-btn"]');
    expect(btn).toBeTruthy();
  });

  it('should show loading first and "Status: resolved" after loading', async () => {
    fixture.detectChanges();
    expect(getText(fixture.nativeElement, 'loading')).toBe('Loading...');
    expect(getText(fixture.nativeElement, 'status')).toBe('Status: loading');

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-testid="loading"]')).toBeNull();
    expect(getText(fixture.nativeElement, 'status')).toBe('Status: resolved');
  });

  it('should load through ProductService.getProduct with the selected id', async () => {
    const spy = jest.spyOn(TestBed.inject(ProductService), 'getProduct');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(spy).toHaveBeenLastCalledWith(1);

    await clickAndSettle(fixture, 'product-btn-3');
    expect(spy).toHaveBeenLastCalledWith(3);
    expect(getText(fixture.nativeElement, 'product-name')).toBe('USB-C Hub');
  });

  it('Reload should call the loader again and keep the product', async () => {
    const spy = jest.spyOn(TestBed.inject(ProductService), 'getProduct');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const callsBefore = spy.mock.calls.length;

    const reload = fixture.nativeElement.querySelector('[data-testid="reload-btn"]');
    expect(reload?.textContent?.trim()).toBe('Reload');
    reload.click();
    fixture.detectChanges();
    expect(getText(fixture.nativeElement, 'status')).toBe('Status: reloading');

    await fixture.whenStable();
    fixture.detectChanges();

    expect(spy.mock.calls.length).toBe(callsBefore + 1);
    expect(getText(fixture.nativeElement, 'status')).toBe('Status: resolved');
    expect(getText(fixture.nativeElement, 'product-name')).toBe('Laptop Pro');
  });
});
