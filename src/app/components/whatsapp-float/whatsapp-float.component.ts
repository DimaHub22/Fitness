// src/app/components/whatsapp-float/whatsapp-float.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-whatsapp-float',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="whatsapp-float-container">
      <!-- Tooltip -->
      <div class="whatsapp-tooltip" [class.visible]="showTooltip">
        <span>Напишите нам в WhatsApp!</span>
        <button class="tooltip-close" (click)="hideTooltip()">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <!-- Button -->
      <a [href]="'https://wa.me/' + env.whatsapp + '?text=' + defaultMessage"
         class="whatsapp-float"
         target="_blank"
         title="Написать в WhatsApp">
        <i class="fab fa-whatsapp"></i>
        <span class="pulse"></span>
      </a>
    </div>
  `,
  styles: [`
    .whatsapp-float-container {
      position: fixed;
      bottom: 30px;
      right: 30px;
      z-index: 998;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 12px;

      @media (max-width: 768px) {
        bottom: 20px;
        right: 20px;
      }
    }

    .whatsapp-tooltip {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 18px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lg);
      opacity: 0;
      visibility: hidden;
      transform: translateY(10px);
      transition: var(--transition);

      &.visible {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }

      span {
        font-size: 14px;
        font-weight: 600;
        color: var(--white);
        white-space: nowrap;
      }
    }

    .tooltip-close {
      width: 24px;
      height: 24px;
      background: var(--bg-secondary);
      border: none;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition-fast);

      i {
        font-size: 10px;
        color: var(--text-muted);
      }

      &:hover {
        background: var(--accent);

        i {
          color: var(--text-dark);
        }
      }
    }

    .whatsapp-float {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #25D366, #128C7E);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 28px;
      box-shadow: 0 6px 30px rgba(37, 211, 102, 0.4);
      transition: var(--transition);
      position: relative;

      &:hover {
        transform: scale(1.1);
        box-shadow: 0 8px 40px rgba(37, 211, 102, 0.5);
      }

      @media (max-width: 768px) {
        width: 54px;
        height: 54px;
        font-size: 24px;
      }
    }

    .pulse {
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: rgba(37, 211, 102, 0.4);
      animation: pulse 2s infinite;
      z-index: -1;
    }

    @keyframes pulse {
      0% {
        transform: scale(1);
        opacity: 1;
      }
      100% {
        transform: scale(1.5);
        opacity: 0;
      }
    }
  `]
})
export class WhatsappFloatComponent {
  env = environment;
  showTooltip = false;
  defaultMessage = encodeURIComponent('Здравствуйте! Интересует информация о клубе BIOМЕХАНИКА');

  constructor() {
    // Показываем тултип через 5 секунд
    setTimeout(() => {
      this.showTooltip = true;
    }, 5000);
  }

  hideTooltip() {
    this.showTooltip = false;
  }
}
