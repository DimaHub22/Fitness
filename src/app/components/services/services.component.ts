// src/app/components/services/services.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  services = [
    {
      id: 'gym',
      icon: 'fas fa-dumbbell',
      title: 'Тренажёрный зал',
      description: 'Более 100 современных тренажёров премиум-класса. Зоны свободных весов, кардио и силовых тренировок.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
      features: ['Technogym', 'Life Fitness', 'Свободные веса', 'Кардио зона']
    },
    {
      id: 'aqua',
      icon: 'fas fa-water',
      title: 'Аквазона',
      description: '25-метровый бассейн с подогревом, джакузи, хаммам и финская сауна для восстановления.',
      image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&q=80',
      features: ['Бассейн 25м', 'Джакузи', 'Хаммам', 'Сауна']
    },
    {
      id: 'spa',
      icon: 'fas fa-spa',
      title: 'SPA & Wellness',
      description: 'Комплекс SPA-процедур: массажи, обёртывания, уход за лицом и телом от профессионалов.',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
      features: ['Массажи', 'Обёртывания', 'Уход за лицом', 'Ароматерапия']
    },
    {
      id: 'group',
      icon: 'fas fa-users',
      title: 'Групповые программы',
      description: 'Более 50 групповых занятий в неделю: йога, пилатес, cycling, HIIT, танцы и многое другое.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
      features: ['Йога', 'Пилатес', 'Cycling', 'HIIT', 'Танцы']
    },
    {
      id: 'kids',
      icon: 'fas fa-child',
      title: 'Детский клуб',
      description: 'Развивающие программы для детей от 3 до 14 лет: бассейн, гимнастика, танцы, единоборства.',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&q=80',
      features: ['От 3 лет', 'Бассейн', 'Гимнастика', 'Единоборства']
    },
    {
      id: 'massage',
      icon: 'fas fa-hand-holding-heart',
      title: 'Массаж',
      description: 'Профессиональные массажисты: спортивный, расслабляющий, лимфодренажный и другие виды.',
      image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&q=80',
      features: ['Спортивный', 'Расслабляющий', 'Лимфодренаж', 'Антицеллюлитный']
    },
    {
      id: 'pilates',
      icon: 'fas fa-person-walking',
      title: 'Студия пилатеса',
      description: 'Отдельная студия пилатеса с реформерами и профессиональными инструкторами.',
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&q=80',
      features: ['Реформеры', 'Мат-пилатес', 'Индивидуально', 'В группах']
    },
    {
      id: 'solarium',
      icon: 'fas fa-sun',
      title: 'Солярий',
      description: 'Современные солярии с высококачественными лампами для безопасного и ровного загара.',
      image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&q=80',
      features: ['Вертикальный', 'Горизонтальный', 'Безопасный загар', 'Косметика']
    }
  ];

  activeService: string | null = null;

  setActive(id: string) {
    this.activeService = id;
  }

  clearActive() {
    this.activeService = null;
  }
}
