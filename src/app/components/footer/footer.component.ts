// src/app/components/footer/footer.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  env = environment;
  currentYear = new Date().getFullYear();

  quickLinks = [
    { label: 'О клубе', id: 'about' },
    { label: 'Услуги', id: 'services' },
    { label: '3D-тур', id: 'tour' },
    { label: 'Расписание', id: 'schedule' },
    { label: 'Тренеры', id: 'trainers' },
    { label: 'Цены', id: 'pricing' },
    { label: 'Отзывы', id: 'testimonials' },
    { label: 'Контакты', id: 'contacts' }
  ];

  services = [
    'Тренажёрный зал',
    'Групповые программы',
    'Персональные тренировки',
    'Бассейн и аквазона',
    'SPA и массаж',
    'Детский клуб',
    'Студия пилатеса',
    'Солярий'
  ];

  scrollTo(id: string) {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }
}
