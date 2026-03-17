// src/app/components/schedule/schedule.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.scss']
})
export class ScheduleComponent {
  days = [
    { short: 'ПН', full: 'Понедельник', key: 'mon' },
    { short: 'ВТ', full: 'Вторник', key: 'tue' },
    { short: 'СР', full: 'Среда', key: 'wed' },
    { short: 'ЧТ', full: 'Четверг', key: 'thu' },
    { short: 'ПТ', full: 'Пятница', key: 'fri' },
    { short: 'СБ', full: 'Суббота', key: 'sat' },
    { short: 'ВС', full: 'Воскресенье', key: 'sun' }
  ];

  categories = [
    { id: 'all', name: 'Все', icon: 'fas fa-th-large' },
    { id: 'cardio', name: 'Кардио', icon: 'fas fa-heartbeat' },
    { id: 'strength', name: 'Силовые', icon: 'fas fa-dumbbell' },
    { id: 'yoga', name: 'Йога', icon: 'fas fa-spa' },
    { id: 'dance', name: 'Танцы', icon: 'fas fa-music' },
    { id: 'aqua', name: 'Аква', icon: 'fas fa-water' }
  ];

  schedule: { [key: string]: any[] } = {
    mon: [
      { time: '07:00', name: 'Утренняя йога', trainer: 'Анна К.', duration: '60 мин', category: 'yoga', hall: 'Зал 1' },
      { time: '09:00', name: 'Cycle', trainer: 'Дмитрий С.', duration: '45 мин', category: 'cardio', hall: 'Cycle зал' },
      { time: '10:30', name: 'Силовая тренировка', trainer: 'Максим П.', duration: '60 мин', category: 'strength', hall: 'Зал 2' },
      { time: '12:00', name: 'Аквааэробика', trainer: 'Елена В.', duration: '45 мин', category: 'aqua', hall: 'Бассейн' },
      { time: '18:00', name: 'HIIT', trainer: 'Сергей М.', duration: '45 мин', category: 'cardio', hall: 'Зал 1' },
      { time: '19:30', name: 'Zumba', trainer: 'Мария Л.', duration: '60 мин', category: 'dance', hall: 'Зал 2' },
      { time: '21:00', name: 'Стретчинг', trainer: 'Анна К.', duration: '45 мин', category: 'yoga', hall: 'Зал 1' }
    ],
    tue: [
      { time: '07:00', name: 'Пилатес', trainer: 'Ольга Н.', duration: '60 мин', category: 'yoga', hall: 'Пилатес студия' },
      { time: '09:00', name: 'Functional Training', trainer: 'Максим П.', duration: '60 мин', category: 'strength', hall: 'Зал 1' },
      { time: '11:00', name: 'Аквааэробика', trainer: 'Елена В.', duration: '45 мин', category: 'aqua', hall: 'Бассейн' },
      { time: '17:00', name: 'Body Sculpt', trainer: 'Дмитрий С.', duration: '60 мин', category: 'strength', hall: 'Зал 2' },
      { time: '19:00', name: 'Латина', trainer: 'Мария Л.', duration: '60 мин', category: 'dance', hall: 'Зал 1' },
      { time: '20:30', name: 'Йога для спины', trainer: 'Анна К.', duration: '60 мин', category: 'yoga', hall: 'Зал 2' }
    ],
    wed: [
      { time: '07:00', name: 'Утренняя йога', trainer: 'Анна К.', duration: '60 мин', category: 'yoga', hall: 'Зал 1' },
      { time: '09:00', name: 'Cycle', trainer: 'Дмитрий С.', duration: '45 мин', category: 'cardio', hall: 'Cycle зал' },
      { time: '10:30', name: 'TRX', trainer: 'Сергей М.', duration: '45 мин', category: 'strength', hall: 'Зал 2' },
      { time: '12:00', name: 'Плавание', trainer: 'Елена В.', duration: '60 мин', category: 'aqua', hall: 'Бассейн' },
      { time: '18:00', name: 'Табата', trainer: 'Максим П.', duration: '30 мин', category: 'cardio', hall: 'Зал 1' },
      { time: '19:00', name: 'Hip-Hop', trainer: 'Мария Л.', duration: '60 мин', category: 'dance', hall: 'Зал 2' },
      { time: '20:30', name: 'Медитация', trainer: 'Анна К.', duration: '45 мин', category: 'yoga', hall: 'Зал 1' }
    ],
    thu: [
      { time: '07:00', name: 'Пилатес', trainer: 'Ольга Н.', duration: '60 мин', category: 'yoga', hall: 'Пилатес студия' },
      { time: '09:00', name: 'Круговая тренировка', trainer: 'Максим П.', duration: '60 мин', category: 'strength', hall: 'Зал 1' },
      { time: '11:00', name: 'Аквааэробика', trainer: 'Елена В.', duration: '45 мин', category: 'aqua', hall: 'Бассейн' },
      { time: '17:00', name: 'Pump', trainer: 'Сергей М.', duration: '60 мин', category: 'strength', hall: 'Зал 2' },
      { time: '19:00', name: 'Zumba', trainer: 'Мария Л.', duration: '60 мин', category: 'dance', hall: 'Зал 1' },
      { time: '20:30', name: 'Хатха-йога', trainer: 'Анна К.', duration: '75 мин', category: 'yoga', hall: 'Зал 2' }
    ],
    fri: [
      { time: '07:00', name: 'Утренняя йога', trainer: 'Анна К.', duration: '60 мин', category: 'yoga', hall: 'Зал 1' },
      { time: '09:00', name: 'Cycle', trainer: 'Дмитрий С.', duration: '45 мин', category: 'cardio', hall: 'Cycle зал' },
      { time: '10:30', name: 'Силовая тренировка', trainer: 'Максим П.', duration: '60 мин', category: 'strength', hall: 'Зал 2' },
      { time: '12:00', name: 'Аквааэробика', trainer: 'Елена В.', duration: '45 мин', category: 'aqua', hall: 'Бассейн' },
      { time: '18:00', name: 'Кроссфит', trainer: 'Сергей М.', duration: '60 мин', category: 'cardio', hall: 'Зал 1' },
      { time: '19:30', name: 'Танец живота', trainer: 'Мария Л.', duration: '60 мин', category: 'dance', hall: 'Зал 2' }
    ],
    sat: [
      { time: '09:00', name: 'Йога выходного дня', trainer: 'Анна К.', duration: '90 мин', category: 'yoga', hall: 'Зал 1' },
      { time: '11:00', name: 'Cycle', trainer: 'Дмитрий С.', duration: '60 мин', category: 'cardio', hall: 'Cycle зал' },
      { time: '12:30', name: 'Аквааэробика', trainer: 'Елена В.', duration: '45 мин', category: 'aqua', hall: 'Бассейн' },
      { time: '14:00', name: 'Body Combat', trainer: 'Сергей М.', duration: '60 мин', category: 'cardio', hall: 'Зал 2' },
      { time: '16:00', name: 'Сальса', trainer: 'Мария Л.', duration: '60 мин', category: 'dance', hall: 'Зал 1' }
    ],
    sun: [
      { time: '10:00', name: 'Пилатес', trainer: 'Ольга Н.', duration: '60 мин', category: 'yoga', hall: 'Пилатес студия' },
      { time: '11:30', name: 'Плавание', trainer: 'Елена В.', duration: '60 мин', category: 'aqua', hall: 'Бассейн' },
      { time: '13:00', name: 'Functional Training', trainer: 'Максим П.', duration: '60 мин', category: 'strength', hall: 'Зал 1' },
      { time: '15:00', name: 'Стретчинг', trainer: 'Анна К.', duration: '60 мин', category: 'yoga', hall: 'Зал 2' },
      { time: '17:00', name: 'Танцевальный микс', trainer: 'Мария Л.', duration: '60 мин', category: 'dance', hall: 'Зал 1' }
    ]
  };

  selectedDay = 'mon';
  selectedCategory = 'all';

  selectDay(day: string) {
    this.selectedDay = day;
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  get filteredSchedule() {
    const daySchedule = this.schedule[this.selectedDay] || [];
    if (this.selectedCategory === 'all') {
      return daySchedule;
    }
    return daySchedule.filter(item => item.category === this.selectedCategory);
  }

  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      cardio: '#ef4444',
      strength: '#3b82f6',
      yoga: '#8b5cf6',
      dance: '#ec4899',
      aqua: '#06b6d4'
    };
    return colors[category] || 'var(--accent)';
  }
}
