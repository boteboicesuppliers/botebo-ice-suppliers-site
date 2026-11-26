import {
  AfterViewInit,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';

export interface ProductItem {
  id: string;
  category: 'Ice Cubes' | 'Ice Blocks';
  name: string;
  spec: string;
  description: string;
  standardPrice: string;
  standardUnit: string;
  bulkPrice: string;
  bulkUnit: string;
  bulkCondition: string;
}

export type ProductFilter = 'All' | 'Ice Cubes' | 'Ice Blocks';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements AfterViewInit {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private destroyRef = inject(DestroyRef);
  private observer: IntersectionObserver | null = null;

  protected readonly selectedCategory = signal<ProductFilter>('All');

  protected readonly products: ProductItem[] = [
    {
      id: 'ice-cubes-3kg',
      category: 'Ice Cubes',
      name: '3kg Ice Cubes Bag',
      spec: '3kg Pack • End User & Bulk Supply',
      description:
        'Clean, crystal-clear ice cubes supplied for everyday retail, hospitality, events, and standing bulk business orders.',
      standardPrice: 'R15',
      standardUnit: '/ 3kg pack (end user)',
      bulkPrice: 'R13',
      bulkUnit: '/ pack',
      bulkCondition: 'Business / bulk from 10 packs',
    },
    {
      id: 'ice-blocks-13kg',
      category: 'Ice Blocks',
      name: '13kg Ice Block',
      spec: '13kg Block • Single & 5-Pack Bulk',
      description:
        'Long-lasting dense ice blocks built for cooler boxes, outdoor events, stalls, and extended cooling.',
      standardPrice: 'R25',
      standardUnit: '/ 13kg block',
      bulkPrice: 'R23',
      bulkUnit: '/ block',
      bulkCondition: 'Bulk price for 5 packs',
    },
  ];

  protected readonly filteredProducts = computed<ProductItem[]>(() => {
    const active = this.selectedCategory();
    if (active === 'All') {
      return this.products;
    }
    return this.products.filter((item) => item.category === active);
  });

  protected setCategory(category: ProductFilter): void {
    this.selectedCategory.set(category);
    queueMicrotask(() => this.revealAllInHost());
  }

  private revealAllInHost(): void {
    const els = this.host.nativeElement.querySelectorAll<HTMLElement>('.anim');
    els.forEach((el) => {
      el.classList.add('anim-in');
      this.observer?.unobserve(el);
    });
  }

  ngAfterViewInit(): void {
    const els = this.host.nativeElement.querySelectorAll<HTMLElement>('.anim');
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('anim-in'));
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('anim-in');
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05 },
    );

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('anim-in');
      } else {
        this.observer?.observe(el);
      }
    });

    this.destroyRef.onDestroy(() => {
      this.observer?.disconnect();
      this.observer = null;
    });
  }
}