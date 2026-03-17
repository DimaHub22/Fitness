// src/app/components/features/features.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.scss']
})
export class FeaturesComponent {
  features = [
    {
      number: '01',
      icon: 'fas fa-ruler-combined',
      value: '600',
      suffix: 'м²',
      title: 'Площадь клуба',
      description: 'Просторное пространство для комфортных тренировок без очередей'
    },
    {
      number: '02',
      icon: 'fas fa-th-large',
      value: '7',
      suffix: '',
      title: 'Фитнес-зон',
      description: 'Отдельные зоны для разных видов тренировок и восстановления'
    },
    {
      number: '03',
      icon: 'fas fa-door-open',
      value: '1',
      suffix: '',
      title: 'Студия пилатеса',
      description: 'Отдельная студия с реформерами и профессиональными инструкторами'
    },
    {
      number: '04',
      icon: 'fas fa-users',
      value: '20+',
      suffix: '',
      title: 'Тренеров',
      description: 'Сертифицированные специалисты с международным опытом работы'
    }
  ];
}
