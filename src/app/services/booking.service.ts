// src/app/services/booking.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';

// ═══════════════════════════════════════════════════════════
// ИНТЕРФЕЙСЫ
// ═══════════════════════════════════════════════════════════

export interface Trainer {
  id: number;
  name: string;
  photo: string;
  role: string;
  specialization: string[];
  rating: number;
  reviewsCount: number;
  experience: string;
}

export interface Service {
  id: number;
  name: string;
  duration: number;
  price: number;
  description: string;
  icon: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface BookingData {
  trainer: Trainer;
  service: Service;
  date: string;
  time: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  message?: string;
}

export interface CreatedBooking {
  id: string;
  bookingData: BookingData;
  status: 'confirmed';
  createdAt: Date;
  confirmationCode: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  // ═══════════════════════════════════════════════════════════
  // СОСТОЯНИЕ
  // ═══════════════════════════════════════════════════════════

  private modalOpen$ = new BehaviorSubject<boolean>(false);
  private preselectedTrainerId$ = new BehaviorSubject<number | null>(null);

  public isModalOpen$ = this.modalOpen$.asObservable();
  public preselectedTrainer$ = this.preselectedTrainerId$.asObservable();

  openModal(trainerId?: number) {
    if (trainerId) {
      this.preselectedTrainerId$.next(trainerId);
    }
    this.modalOpen$.next(true);
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.modalOpen$.next(false);
    this.preselectedTrainerId$.next(null);
    document.body.style.overflow = '';
  }

  // ═══════════════════════════════════════════════════════════
  // МОКОВЫЕ ДАННЫЕ - ТРЕНЕРЫ
  // ═══════════════════════════════════════════════════════════

  private trainers: Trainer[] = [
    {
      id: 1,
      name: 'Максим Петров',
      photo: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80',
      role: 'Главный тренер',
      specialization: ['Силовые', 'Функциональный тренинг', 'Кроссфит'],
      rating: 4.9,
      reviewsCount: 156,
      experience: '12 лет'
    },
    {
      id: 2,
      name: 'Анна Козлова',
      photo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
      role: 'Йога-инструктор',
      specialization: ['Хатха-йога', 'Медитация', 'Стретчинг'],
      rating: 5.0,
      reviewsCount: 203,
      experience: '8 лет'
    },
    {
      id: 3,
      name: 'Дмитрий Сидоров',
      photo: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80',
      role: 'Cycle-инструктор',
      specialization: ['Cycling', 'HIIT', 'Кардио'],
      rating: 4.8,
      reviewsCount: 98,
      experience: '6 лет'
    },
    {
      id: 4,
      name: 'Елена Волкова',
      photo: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&q=80',
      role: 'Тренер по плаванию',
      specialization: ['Плавание', 'Аквааэробика', 'Реабилитация'],
      rating: 4.9,
      reviewsCount: 134,
      experience: '10 лет'
    },
    {
      id: 5,
      name: 'Сергей Морозов',
      photo: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80',
      role: 'Тренер по кроссфиту',
      specialization: ['CrossFit', 'TRX', 'Функциональный тренинг'],
      rating: 4.7,
      reviewsCount: 87,
      experience: '7 лет'
    },
    {
      id: 6,
      name: 'Мария Лебедева',
      photo: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80',
      role: 'Танцевальный инструктор',
      specialization: ['Zumba', 'Латина', 'Hip-Hop'],
      rating: 4.9,
      reviewsCount: 167,
      experience: '9 лет'
    },
    {
      id: 7,
      name: 'Алексей Николаев',
      photo: 'https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=400&q=80',
      role: 'Персональный тренер',
      specialization: ['Бодибилдинг', 'Powerlifting', 'Коррекция веса'],
      rating: 4.8,
      reviewsCount: 142,
      experience: '11 лет'
    },
    {
      id: 8,
      name: 'Ольга Смирнова',
      photo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
      role: 'Пилатес-инструктор',
      specialization: ['Пилатес', 'Реформер', 'Постуральная гимнастика'],
      rating: 5.0,
      reviewsCount: 189,
      experience: '10 лет'
    }
  ];

  // ═══════════════════════════════════════════════════════════
  // МОКОВЫЕ ДАННЫЕ - УСЛУГИ
  // ═══════════════════════════════════════════════════════════

  private services: Service[] = [
    {
      id: 1,
      name: 'Персональная тренировка',
      duration: 60,
      price: 3500,
      description: 'Индивидуальная тренировка с тренером по вашим целям и задачам',
      icon: 'fas fa-user'
    },
    {
      id: 2,
      name: 'Сплит-тренировка (2 человека)',
      duration: 60,
      price: 2500,
      description: 'Тренировка в паре с другом, коллегой или партнёром',
      icon: 'fas fa-user-friends'
    },
    {
      id: 3,
      name: 'Вводная тренировка',
      duration: 45,
      price: 0,
      description: 'Бесплатное знакомство с тренером, оценка физической формы и целей',
      icon: 'fas fa-gift'
    },
    {
      id: 4,
      name: 'Составление программы',
      duration: 90,
      price: 5000,
      description: 'Разработка персональной программы тренировок на 4-8 недель',
      icon: 'fas fa-clipboard-list'
    },
    {
      id: 5,
      name: 'Функциональный тренинг',
      duration: 55,
      price: 3000,
      description: 'Комплексная тренировка на развитие всех физических качеств',
      icon: 'fas fa-running'
    },
    {
      id: 6,
      name: 'Стретчинг / Растяжка',
      duration: 45,
      price: 2000,
      description: 'Занятие на развитие гибкости и подвижности суставов',
      icon: 'fas fa-spa'
    },
    {
      id: 7,
      name: 'Реабилитация после травм',
      duration: 60,
      price: 4000,
      description: 'Восстановительные тренировки под контролем специалиста',
      icon: 'fas fa-heartbeat'
    },
    {
      id: 8,
      name: 'Онлайн-консультация',
      duration: 30,
      price: 1500,
      description: 'Видеозвонок с тренером для обсуждения программы и питания',
      icon: 'fas fa-video'
    }
  ];

  // ═══════════════════════════════════════════════════════════
  // API МЕТОДЫ (имитация запросов к серверу)
  // ═══════════════════════════════════════════════════════════

  getTrainers(): Observable<Trainer[]> {
    return of(this.trainers).pipe(delay(600));
  }

  getTrainerById(id: number): Observable<Trainer | undefined> {
    const trainer = this.trainers.find(t => t.id === id);
    return of(trainer).pipe(delay(300));
  }

  getServices(): Observable<Service[]> {
    return of(this.services).pipe(delay(400));
  }

  getTrainerServices(trainerId: number): Observable<Service[]> {
    // В реальном приложении фильтровали бы по специализации тренера
    return of(this.services).pipe(delay(400));
  }

  getAvailableSlots(trainerId: number, date: string): Observable<TimeSlot[]> {
    const allSlots = [
      '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
      '13:00', '14:00', '15:00', '16:00', '17:00', '18:00',
      '19:00', '20:00', '21:00'
    ];

    // Генерируем случайную доступность для демо
    const dateHash = date.split('-').reduce((acc, val) => acc + parseInt(val), 0);
    const trainerHash = trainerId * 7;

    const slots: TimeSlot[] = allSlots.map((time, index) => {
      // Детерминированная "случайность" на основе даты и тренера
      const hash = (dateHash + trainerHash + index * 13) % 10;
      return {
        time,
        available: hash > 2 // ~70% слотов доступны
      };
    });

    // Гарантируем минимум 5 доступных слотов
    let availableCount = slots.filter(s => s.available).length;
    for (let i = 0; i < slots.length && availableCount < 5; i++) {
      if (!slots[i].available) {
        slots[i].available = true;
        availableCount++;
      }
    }

    return of(slots).pipe(delay(500));
  }

  getBusyDates(trainerId: number, month: string): Observable<string[]> {
    const busyDates: string[] = [];
    const [year, monthNum] = month.split('-').map(Number);
    const daysInMonth = new Date(year, monthNum, 0).getDate();

    // Генерируем 2-4 полностью занятых дня
    const busyCount = 2 + (trainerId % 3);
    const dateHash = trainerId * 13;

    for (let i = 0; i < busyCount; i++) {
      const day = ((dateHash + i * 7) % daysInMonth) + 1;
      const dateStr = `${year}-${String(monthNum).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      if (!busyDates.includes(dateStr)) {
        busyDates.push(dateStr);
      }
    }

    return of(busyDates).pipe(delay(300));
  }

  createBooking(data: BookingData): Observable<CreatedBooking> {
    // Имитация создания записи на сервере
    const booking: CreatedBooking = {
      id: 'BK-' + Date.now().toString(36).toUpperCase(),
      bookingData: data,
      status: 'confirmed',
      createdAt: new Date(),
      confirmationCode: this.generateCode()
    };

    // Имитируем отправку SMS/Email (в реальном приложении это делал бы бэкенд)
    console.log('📧 Отправка подтверждения на:', data.clientEmail);
    console.log('📱 Отправка SMS на:', data.clientPhone);
    console.log('📋 Данные записи:', booking);

    return of(booking).pipe(delay(1800));
  }

  cancelBooking(bookingId: string): Observable<{ success: boolean }> {
    return of({ success: true }).pipe(delay(800));
  }

  private generateCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }
}



// // src/app/services/booking.service.ts
// import { Injectable } from '@angular/core';
// import { BehaviorSubject, Observable, of, delay } from 'rxjs';
//
// // ═══════════════════════════════════════════════════════════
// // ИНТЕРФЕЙСЫ
// // ═══════════════════════════════════════════════════════════
//
// export interface Trainer {
//   id: number;
//   name: string;
//   photo: string;
//   role: string;
//   specialization: string[];
//   rating: number;
//   reviewsCount: number;
//   experience: string;
// }
//
// export interface Service {
//   id: number;
//   name: string;
//   duration: number;
//   price: number;
//   description: string;
//   icon: string;
// }
//
// export interface TimeSlot {
//   time: string;
//   available: boolean;
// }
//
// export interface BookingData {
//   trainer: Trainer;
//   service: Service;
//   date: string;
//   time: string;
//   clientName: string;
//   clientPhone: string;
//   clientEmail?: string;
//   message?: string;
// }
//
// export interface CreatedBooking {
//   id: string;
//   bookingData: BookingData;
//   status: 'confirmed';
//   createdAt: Date;
//   confirmationCode: string;
// }
//
// @Injectable({
//   providedIn: 'root'
// })
// export class BookingService {
//
//   // ═══════════════════════════════════════════════════════════
//   // СОСТОЯНИЕ МОДАЛЬНОГО ОКНА
//   // ═══════════════════════════════════════════════════════════
//
//   private modalOpen$ = new BehaviorSubject<boolean>(false);
//   public isModalOpen$ = this.modalOpen$.asObservable();
//
//   openModal() {
//     this.modalOpen$.next(true);
//     document.body.style.overflow = 'hidden';
//   }
//
//   closeModal() {
//     this.modalOpen$.next(false);
//     document.body.style.overflow = '';
//   }
//
//   // ═══════════════════════════════════════════════════════════
//   // МОКОВЫЕ ДАННЫЕ - ТРЕНЕРЫ
//   // ═══════════════════════════════════════════════════════════
//
//   private trainers: Trainer[] = [
//     {
//       id: 1,
//       name: 'Максим Петров',
//       photo: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80',
//       role: 'Главный тренер',
//       specialization: ['Силовые', 'Функциональный тренинг', 'Кроссфит'],
//       rating: 4.9,
//       reviewsCount: 156,
//       experience: '12 лет'
//     },
//     {
//       id: 2,
//       name: 'Анна Козлова',
//       photo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
//       role: 'Йога-инструктор',
//       specialization: ['Хатха-йога', 'Медитация', 'Стретчинг'],
//       rating: 5.0,
//       reviewsCount: 203,
//       experience: '8 лет'
//     },
//     {
//       id: 3,
//       name: 'Дмитрий Сидоров',
//       photo: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80',
//       role: 'Cycle-инструктор',
//       specialization: ['Cycling', 'HIIT', 'Кардио'],
//       rating: 4.8,
//       reviewsCount: 98,
//       experience: '6 лет'
//     },
//     {
//       id: 4,
//       name: 'Елена Волкова',
//       photo: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&q=80',
//       role: 'Тренер по плаванию',
//       specialization: ['Плавание', 'Аквааэробика', 'Реабилитация'],
//       rating: 4.9,
//       reviewsCount: 134,
//       experience: '10 лет'
//     },
//     {
//       id: 5,
//       name: 'Сергей Морозов',
//       photo: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80',
//       role: 'Тренер по кроссфиту',
//       specialization: ['CrossFit', 'TRX', 'Функциональный тренинг'],
//       rating: 4.7,
//       reviewsCount: 87,
//       experience: '7 лет'
//     },
//     {
//       id: 6,
//       name: 'Мария Лебедева',
//       photo: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80',
//       role: 'Танцевальный инструктор',
//       specialization: ['Zumba', 'Латина', 'Hip-Hop'],
//       rating: 4.9,
//       reviewsCount: 167,
//       experience: '9 лет'
//     }
//   ];
//
//   // ═══════════════════════════════════════════════════════════
//   // МОКОВЫЕ ДАННЫЕ - УСЛУГИ
//   // ═══════════════════════════════════════════════════════════
//
//   private services: Service[] = [
//     {
//       id: 1,
//       name: 'Персональная тренировка',
//       duration: 60,
//       price: 3500,
//       description: 'Индивидуальная тренировка с тренером по вашим целям',
//       icon: 'fas fa-user'
//     },
//     {
//       id: 2,
//       name: 'Сплит-тренировка (2 чел.)',
//       duration: 60,
//       price: 2500,
//       description: 'Тренировка в паре с другом или партнёром',
//       icon: 'fas fa-user-friends'
//     },
//     {
//       id: 3,
//       name: 'Вводная тренировка',
//       duration: 45,
//       price: 0,
//       description: 'Бесплатное знакомство с тренером и залом',
//       icon: 'fas fa-gift'
//     },
//     {
//       id: 4,
//       name: 'Составление программы',
//       duration: 90,
//       price: 5000,
//       description: 'Разработка персональной программы тренировок',
//       icon: 'fas fa-clipboard-list'
//     },
//     {
//       id: 5,
//       name: 'Функциональный тренинг',
//       duration: 55,
//       price: 3000,
//       description: 'Тренировка на развитие всех физических качеств',
//       icon: 'fas fa-running'
//     },
//     {
//       id: 6,
//       name: 'Стретчинг',
//       duration: 45,
//       price: 2000,
//       description: 'Занятие на растяжку и гибкость',
//       icon: 'fas fa-spa'
//     }
//   ];
//
//   // ═══════════════════════════════════════════════════════════
//   // API МЕТОДЫ (имитация)
//   // ═══════════════════════════════════════════════════════════
//
//   getTrainers(): Observable<Trainer[]> {
//     // Имитация задержки API
//     return of(this.trainers).pipe(delay(500));
//   }
//
//   getServices(): Observable<Service[]> {
//     return of(this.services).pipe(delay(300));
//   }
//
//   getTrainerServices(trainerId: number): Observable<Service[]> {
//     // Все тренеры могут предоставлять все услуги (для демо)
//     return of(this.services).pipe(delay(300));
//   }
//
//   getAvailableSlots(trainerId: number, date: string): Observable<TimeSlot[]> {
//     // Генерируем случайные доступные слоты
//     const allSlots = [
//       '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
//       '13:00', '14:00', '15:00', '16:00', '17:00', '18:00',
//       '19:00', '20:00', '21:00'
//     ];
//
//     const slots: TimeSlot[] = allSlots.map(time => ({
//       time,
//       // Случайная доступность (70% слотов доступны)
//       available: Math.random() > 0.3
//     }));
//
//     // Гарантируем что хотя бы 5 слотов доступны
//     let availableCount = slots.filter(s => s.available).length;
//     if (availableCount < 5) {
//       for (let i = 0; i < slots.length && availableCount < 5; i++) {
//         if (!slots[i].available) {
//           slots[i].available = true;
//           availableCount++;
//         }
//       }
//     }
//
//     return of(slots).pipe(delay(400));
//   }
//
//   getBusyDates(trainerId: number, month: string): Observable<string[]> {
//     // Возвращаем несколько случайных "полностью занятых" дней
//     const busyDates: string[] = [];
//     const [year, monthNum] = month.split('-').map(Number);
//     const daysInMonth = new Date(year, monthNum, 0).getDate();
//
//     // Делаем 3-5 дней полностью занятыми
//     const busyCount = Math.floor(Math.random() * 3) + 3;
//     for (let i = 0; i < busyCount; i++) {
//       const day = Math.floor(Math.random() * daysInMonth) + 1;
//       const dateStr = `${year}-${String(monthNum).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
//       if (!busyDates.includes(dateStr)) {
//         busyDates.push(dateStr);
//       }
//     }
//
//     return of(busyDates).pipe(delay(200));
//   }
//
//   createBooking(data: BookingData): Observable<CreatedBooking> {
//     // Имитация создания записи
//     const booking: CreatedBooking = {
//       id: 'BK' + Date.now().toString().slice(-8),
//       bookingData: data,
//       status: 'confirmed',
//       createdAt: new Date(),
//       confirmationCode: this.generateConfirmationCode()
//     };
//
//     return of(booking).pipe(delay(1500));
//   }
//
//   private generateConfirmationCode(): string {
//     const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
//     let code = '';
//     for (let i = 0; i < 6; i++) {
//       code += chars.charAt(Math.floor(Math.random() * chars.length));
//     }
//     return code;
//   }
// }
