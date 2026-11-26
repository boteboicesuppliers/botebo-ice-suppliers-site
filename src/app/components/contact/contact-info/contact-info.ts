import { AfterViewInit, Component, DestroyRef, ElementRef, inject } from '@angular/core';

@Component({
  selector: 'app-contact-info',
  imports: [],
  templateUrl: './contact-info.html',
  styleUrl: './contact-info.css',
})
export class ContactInfo implements AfterViewInit {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private destroyRef = inject(DestroyRef);

  ngAfterViewInit(): void {
    const els = this.host.nativeElement.querySelectorAll<HTMLElement>('.anim');
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((e) => e.classList.add('anim-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('anim-in');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    els.forEach((e) => io.observe(e));
    this.destroyRef.onDestroy(() => io.disconnect());
  }
}