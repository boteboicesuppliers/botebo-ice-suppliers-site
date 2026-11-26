import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
} from '@angular/core';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faqs-list',
  imports: [],
  templateUrl: './faqs-list.html',
  styleUrl: './faqs-list.css',
})
export class FaqsList implements AfterViewInit {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private destroyRef = inject(DestroyRef);
  private observer: IntersectionObserver | null = null;

  protected readonly openIds = signal<Set<string>>(new Set(['faq-0']));

  protected readonly faqs: FaqItem[] = [
    {
      id: 'faq-0',
      question: 'Do you deliver outside the Vaal Triangle?',
      answer:
        'Generally, our deliveries are limited to the Vaal Triangle. However, customers outside the area are welcome to get in touch with us to discuss and negotiate transportation arrangements.',
    },
    {
      id: 'faq-1',
      question: 'Do you sell ice to businesses?',
      answer:
        'Yes. We supply businesses, retailers, resellers, hospitality establishments, events, and other commercial customers.',
    },
    {
      id: 'faq-2',
      question: 'Do you sell ice for resale?',
      answer:
        'Yes. We supply customers purchasing ice for resale and ongoing distribution. Contact us to discuss your required quantities and supply requirements.',
    },
    {
      id: 'faq-3',
      question: 'What types of ice do you supply?',
      answer:
        'We supply ice blocks and ice cubes in various bag sizes, subject to availability.',
    },
    {
      id: 'faq-4',
      question: 'What bag sizes are available?',
      answer:
        'Our available bag sizes may vary depending on the product. Contact us for our current range of ice block and ice cube sizes.',
    },
    {
      id: 'faq-5',
      question: 'Can I purchase ice on a recurring basis?',
      answer:
        'Yes. We can accommodate ongoing customers who require regular ice replenishment, subject to availability and agreed supply arrangements.',
    },
    {
      id: 'faq-6',
      question: 'Do you supply events and functions?',
      answer:
        'Yes. We can supply ice for events, functions, parties, and other occasions. Larger requirements should be arranged in advance.',
    },
    {
      id: 'faq-7',
      question: 'Can I collect my order?',
      answer:
        'Yes, collection arrangements can be discussed when placing your order.',
    },
    {
      id: 'faq-8',
      question: 'Do you offer wholesale pricing?',
      answer:
        'Wholesale pricing may be available depending on the quantity ordered and the nature of the purchase. Contact us to discuss your requirements.',
    },
    {
      id: 'faq-9',
      question: 'How do I place an order?',
      answer:
        'Contact us with the type of ice, quantity required, preferred collection or delivery arrangement, and your location. We will confirm availability and pricing.',
    },
    {
      id: 'faq-10',
      question: 'Do you have minimum order quantities?',
      answer:
        'Minimum quantities may apply depending on the order type and delivery requirements. Contact us for details.',
    },
    {
      id: 'faq-11',
      question: 'How far in advance should I place a bulk order?',
      answer:
        'For larger orders, we recommend placing your order in advance to allow us to confirm stock availability and prepare your order.',
    },
    {
      id: 'faq-12',
      question: 'Can businesses become regular customers?',
      answer:
        'Yes. We welcome businesses requiring a reliable ongoing supply of ice and can discuss recurring supply arrangements.',
    },
  ];

  protected isOpen(id: string): boolean {
    return this.openIds().has(id);
  }

  protected toggleItem(id: string): void {
    const next = new Set(this.openIds());
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    this.openIds.set(next);
  }

  protected expandAll(): void {
    this.openIds.set(new Set(this.faqs.map((f) => f.id)));
  }

  protected collapseAll(): void {
    this.openIds.set(new Set());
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