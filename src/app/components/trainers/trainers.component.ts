// src/app/components/trainers/trainers.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trainers.component.html',
  styleUrls: ['./trainers.component.scss']
})
export class TrainersComponent {
  trainers = [
    {
      name: 'Максим Петров',
      role: 'Главный тренер',
      specialization: 'Силовые тренировки, Функциональный тренинг',
      experience: '12 лет',
      image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=500&q=80',
      achievements: ['Мастер спорта', 'Сертификат NSCA'],
      social: { instagram: '#', vk: '#', telegram: '#' }
    },
    {
      name: 'Анна Козлова',
      role: 'Йога-инструктор',
      specialization: 'Хатха-йога, Медитация, Стретчинг',
      experience: '8 лет',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=500&q=80',
      achievements: ['Сертификат Yoga Alliance 500h', 'Обучение в Индии'],
      social: { instagram: '#', vk: '#', telegram: '#' }
    },
    {
      name: 'Дмитрий Сидоров',
      role: 'Cycle-инструктор',
      specialization: 'Cycling, HIIT, Кардио программы',
      experience: '6 лет',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=80',
      achievements: ['Сертификат Les Mills', 'Spinning® Instructor'],
      social: { instagram: '#', vk: '#', telegram: '#' }
    },
    {
      name: 'Елена Волкова',
      role: 'Тренер по плаванию',
      specialization: 'Плавание, Аквааэробика',
      experience: '10 лет',
      image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=500&q=80',
      achievements: ['КМС по плаванию', 'Aqua Fitness Pro'],
      social: { instagram: '#', vk: '#', telegram: '#' }
    },
    {
      name: 'Сергей Морозов',
      role: 'Тренер по кроссфиту',
      specialization: 'CrossFit, Функциональный тренинг, TRX',
      experience: '7 лет',
      image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&q=80',
      achievements: ['CrossFit Level 2', 'Kettlebell Instructor'],
      social: { instagram: '#', vk: '#', telegram: '#' }
    },
    {
      name: 'Мария Лебедева',
      role: 'Танцевальный инструктор',
      specialization: 'Zumba, Латина, Hip-Hop',
      experience: '9 лет',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&q=80',
      achievements: ['Zumba® Instructor', 'Чемпионка по латине'],
      social: { instagram: '#', vk: '#', telegram: '#' }
    },
    {
      name: 'Ольга Новикова',
      role: 'Пилатес-инструктор',
      specialization: 'Пилатес, Реформер, Постуральная коррекция',
      experience: '11 лет',
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=500&q=80',
      achievements: ['STOTT PILATES®', 'Реабилитолог'],
      social: { instagram: '#', vk: '#', telegram: '#' }
    },
    {
      name: 'Алексей Громов',
      role: 'Персональный тренер',
      specialization: 'Бодибилдинг, Коррекция фигуры',
      experience: '14 лет',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80',
      achievements: ['МСМК', 'Диетолог-нутрициолог'],
      social: { instagram: '#', vk: '#', telegram: '#' }
    }
  ];
}
