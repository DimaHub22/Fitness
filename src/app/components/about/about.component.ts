// src/app/components/about/about.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  env = environment;

  features = [
    {
      icon: 'fas fa-gem',
      title: 'Дизайнерский лофт',
      description: 'Уникальное пространство, созданное ведущими архитекторами для вдохновляющих тренировок'
    },
    {
      icon: 'fas fa-layer-group',
      title: 'Уникальная зонировка',
      description: '7 функциональных зон для любых целей: от силовых до релаксации'
    },
    {
      icon: 'fas fa-user-tie',
      title: 'Лучшие специалисты',
      description: 'Команда из 20+ сертифицированных тренеров с международным опытом'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Контроль прогресса',
      description: 'Систематический мониторинг результатов и корректировка программы'
    }
  ];

  stats = [
    { value: '600', suffix: 'м²', label: 'Площадь клуба' },
    { value: '7', suffix: '', label: 'Фитнес-зон' },
    { value: '20', suffix: '+', label: 'Тренеров' },
    { value: '15', suffix: '+', label: 'Лет опыта' }
  ];
}
