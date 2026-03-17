// src/app/components/scroll-top/scroll-top.component.ts
import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scroll-top',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      class="scroll-top"
      [class.visible]="isVisible"
      (click)="scrollToTop()"
      title="Наверх">
      <i class="fas fa-arrow-up"></i>
    </button>
  `,
  styles: [`
    .scroll-top {
      position: fixed;
      bottom: 30px;
      left: 30px;
      width: 50px;
      height: 50px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 997;
      opacity: 0;
      visibility: hidden;
      transform: translateY(20px);
      transition: all 0.4s ease;

      i {
        color: var(--accent);
        font-size: 18px;
        transition: transform 0.3s;
      }

      &.visible {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }

      &:hover {
        background: var(--accent);
        border-color: var(--accent);
        transform: translateY(-4px);

        i {
          color: var(--text-dark);
          transform: translateY(-2px);
        }
      }

      @media (max-width: 768px) {
        bottom: 20px;
        left: 20px;
        width: 44px;
        height: 44px;

        i {
          font-size: 16px;
        }
      }
    }
  `]
})
export class ScrollTopComponent {
  isVisible = false;

  @HostListener('window:scroll')
  onScroll() {
    this.isVisible = window.scrollY > 500;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
