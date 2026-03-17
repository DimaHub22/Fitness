// src/app/components/testimonials/testimonials.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent {
  testimonials = [
    {
      name: 'Екатерина Смирнова',
      role: 'Маркетолог',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      text: 'Занимаюсь в BIOМЕХАНИКА уже 2 года. За это время полностью изменила своё тело и образ жизни. Тренеры — настоящие профессионалы, а атмосфера в клубе мотивирует приходить снова и снова!',
      rating: 5,
      result: 'Похудела на 15 кг'
    },
    {
      name: 'Михаил Волков',
      role: 'IT-директор',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      text: 'Идеальный клуб для тех, кто ценит качество. Современное оборудование, чистота, профессиональные тренеры. Особенно нравится бассейн и SPA после тяжёлой тренировки.',
      rating: 5,
      result: 'Набрал 8 кг мышечной массы'
    },
    {
      name: 'Анна Кузнецова',
      role: 'Предприниматель',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      text: 'Выбирала клуб долго и остановилась на BIOМЕХАНИКА. Не пожалела ни разу! Групповые программы разнообразные, йога по утрам — моя любимая традиция. Рекомендую всем!',
      rating: 5,
      result: 'Улучшила гибкость и осанку'
    },
    {
      name: 'Дмитрий Новиков',
      role: 'Врач',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
      text: 'Как врач, могу сказать, что подход к тренировкам здесь правильный. Тренеры учитывают индивидуальные особенности, что очень важно для здоровья. Клуб премиум-класса!',
      rating: 5,
      result: 'Избавился от болей в спине'
    },
    {
      name: 'Ольга Петрова',
      role: 'Дизайнер',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
      text: 'Хожу с ребёнком — он в детском клубе, я на тренировках. Очень удобно! Детям нравится, программы для детей отличные. А мне наконец-то удаётся выделить время на себя.',
      rating: 5,
      result: 'Вернула форму после родов'
    }
  ];

  currentSlide = 0;

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.testimonials.length;
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.testimonials.length - 1 : this.currentSlide - 1;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }
}
