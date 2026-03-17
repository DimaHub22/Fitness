
// src/app/components/booking/booking-modal/booking-modal.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { trigger, transition, style, animate } from '@angular/animations';
import {
  BookingService,
  Trainer,
  Service,
  TimeSlot,
  BookingData,
  CreatedBooking
} from '../../../services/booking.service';
import { BookingCalendarComponent } from '../booking-calendar/booking-calendar.component';
import { BookingSlotsComponent } from '../booking-slots/booking-slots.component';
import { BookingSuccessComponent } from '../booking-success/booking-success.component';

type Step = 'trainer' | 'service' | 'datetime' | 'form' | 'success';

@Component({
  selector: 'app-booking-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BookingCalendarComponent,
    BookingSlotsComponent,
    BookingSuccessComponent
  ],
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(20px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateX(-20px)' }))
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms ease-out', style({ opacity: 1 }))
      ])
    ])
  ],
  templateUrl: './booking-modal.component.html',
  styleUrls: ['./booking-modal.component.scss']
})
export class BookingModalComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  isOpen = false;
  currentStep: Step = 'trainer';
  isLoading = false;
  error: string | null = null;

  // Данные
  trainers: Trainer[] = [];
  services: Service[] = [];
  timeSlots: TimeSlot[] = [];

  // Выбранные значения
  selectedTrainer: Trainer | null = null;
  selectedService: Service | null = null;
  selectedDate: string = '';
  selectedTime: string = '';

  // Форма клиента
  clientForm = {
    name: '',
    phone: '',
    email: '',
    message: '',
    agree: false
  };

  // Результат записи
  createdBooking: CreatedBooking | null = null;

  // Шаги
  steps = [
    { key: 'trainer' as Step, label: 'Тренер', icon: 'fas fa-user' },
    { key: 'service' as Step, label: 'Услуга', icon: 'fas fa-dumbbell' },
    { key: 'datetime' as Step, label: 'Дата и время', icon: 'fas fa-calendar' },
    { key: 'form' as Step, label: 'Контакты', icon: 'fas fa-edit' }
  ];

  constructor(private bookingService: BookingService) {}

  ngOnInit() {
    this.bookingService.isModalOpen$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isOpen => {
        this.isOpen = isOpen;
        if (isOpen) {
          this.resetForm();
          this.loadTrainers();
        }
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ═══════════════════════════════════════════════════════════
  // ЗАГРУЗКА ДАННЫХ
  // ═══════════════════════════════════════════════════════════

  loadTrainers() {
    this.isLoading = true;
    this.bookingService.getTrainers()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (trainers) => {
          this.trainers = trainers;
          this.isLoading = false;
        },
        error: () => {
          this.error = 'Не удалось загрузить список тренеров';
          this.isLoading = false;
        }
      });
  }

  loadServices(trainerId: number) {
    this.isLoading = true;
    this.bookingService.getTrainerServices(trainerId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (services) => {
          this.services = services;
          this.isLoading = false;
        },
        error: () => {
          this.error = 'Не удалось загрузить услуги';
          this.isLoading = false;
        }
      });
  }

  loadTimeSlots(date: string) {
    if (!this.selectedTrainer) return;

    this.isLoading = true;
    this.timeSlots = [];

    this.bookingService.getAvailableSlots(this.selectedTrainer.id, date)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (slots) => {
          this.timeSlots = slots;
          this.isLoading = false;
        },
        error: () => {
          this.error = 'Не удалось загрузить доступное время';
          this.isLoading = false;
        }
      });
  }

  // ═══════════════════════════════════════════════════════════
  // ВЫБОР ЗНАЧЕНИЙ
  // ═══════════════════════════════════════════════════════════

  selectTrainer(trainer: Trainer) {
    this.selectedTrainer = trainer;
    this.selectedService = null;
    this.selectedDate = '';
    this.selectedTime = '';
    this.timeSlots = [];
    this.loadServices(trainer.id);
    this.currentStep = 'service';
    this.error = null;
  }

  selectService(service: Service) {
    this.selectedService = service;
    this.selectedDate = '';
    this.selectedTime = '';
    this.timeSlots = [];
    this.currentStep = 'datetime';
    this.error = null;
  }

  onDateSelected(date: string) {
    this.selectedDate = date;
    this.selectedTime = '';
    this.loadTimeSlots(date);
  }

  onTimeSelected(time: string) {
    this.selectedTime = time;
    this.currentStep = 'form';
    this.error = null;
  }

  // ═══════════════════════════════════════════════════════════
  // НАВИГАЦИЯ
  // ═══════════════════════════════════════════════════════════

  goToStep(step: Step) {
    const stepOrder: Step[] = ['trainer', 'service', 'datetime', 'form'];
    const currentIndex = stepOrder.indexOf(this.currentStep);
    const targetIndex = stepOrder.indexOf(step);

    if (targetIndex <= currentIndex) {
      this.currentStep = step;
      this.error = null;
    }
  }

  goBack() {
    const stepOrder: Step[] = ['trainer', 'service', 'datetime', 'form'];
    const currentIndex = stepOrder.indexOf(this.currentStep);
    if (currentIndex > 0) {
      this.currentStep = stepOrder[currentIndex - 1];
      this.error = null;
    }
  }

  isStepCompleted(step: string): boolean {
    switch (step) {
      case 'trainer': return !!this.selectedTrainer;
      case 'service': return !!this.selectedService;
      case 'datetime': return !!this.selectedDate && !!this.selectedTime;
      case 'form': return false;
      default: return false;
    }
  }

  isStepActive(step: string): boolean {
    return this.currentStep === step;
  }

  isStepAccessible(step: Step): boolean {
    const stepOrder: Step[] = ['trainer', 'service', 'datetime', 'form'];
    const currentIndex = stepOrder.indexOf(this.currentStep);
    const targetIndex = stepOrder.indexOf(step);
    return targetIndex <= currentIndex;
  }

  // ═══════════════════════════════════════════════════════════
  // ОТПРАВКА ФОРМЫ
  // ═══════════════════════════════════════════════════════════

  submitBooking() {
    if (!this.validateForm()) return;

    this.isLoading = true;
    this.error = null;

    const bookingData: BookingData = {
      trainer: this.selectedTrainer!,
      service: this.selectedService!,
      date: this.selectedDate,
      time: this.selectedTime,
      clientName: this.clientForm.name.trim(),
      clientPhone: this.formatPhone(this.clientForm.phone),
      clientEmail: this.clientForm.email.trim() || undefined,
      message: this.clientForm.message.trim() || undefined
    };

    this.bookingService.createBooking(bookingData)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (booking) => {
          this.createdBooking = booking;
          this.currentStep = 'success';
          this.isLoading = false;
        },
        error: (err) => {
          this.error = err.error?.message || 'Произошла ошибка при записи. Попробуйте ещё раз.';
          this.isLoading = false;
        }
      });
  }

  validateForm(): boolean {
    this.error = null;

    if (!this.clientForm.name.trim()) {
      this.error = 'Пожалуйста, введите ваше имя';
      return false;
    }

    if (this.clientForm.name.trim().length < 2) {
      this.error = 'Имя должно содержать минимум 2 символа';
      return false;
    }

    const phoneDigits = this.clientForm.phone.replace(/\D/g, '');
    if (!phoneDigits || phoneDigits.length < 10) {
      this.error = 'Пожалуйста, введите корректный номер телефона';
      return false;
    }

    if (this.clientForm.email && !this.isValidEmail(this.clientForm.email)) {
      this.error = 'Пожалуйста, введите корректный email';
      return false;
    }

    if (!this.clientForm.agree) {
      this.error = 'Необходимо согласие на обработку персональных данных';
      return false;
    }

    return true;
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  formatPhone(phone: string): string {
    const digits = phone.replace(/\D/g, '');
    if (digits.startsWith('8') && digits.length === 11) {
      return '7' + digits.slice(1);
    }
    if (digits.startsWith('7') && digits.length === 11) {
      return digits;
    }
    return digits;
  }

  // ═══════════════════════════════════════════════════════════
  // МАСКА ТЕЛЕФОНА
  // ═══════════════════════════════════════════════════════════

  onPhoneInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');

    if (value.startsWith('8')) {
      value = '7' + value.slice(1);
    }

    if (!value.startsWith('7') && value.length > 0) {
      value = '7' + value;
    }

    let formatted = '';
    if (value.length > 0) {
      formatted = '+7';
    }
    if (value.length > 1) {
      formatted += ' (' + value.slice(1, 4);
    }
    if (value.length > 4) {
      formatted += ') ' + value.slice(4, 7);
    }
    if (value.length > 7) {
      formatted += '-' + value.slice(7, 9);
    }
    if (value.length > 9) {
      formatted += '-' + value.slice(9, 11);
    }

    this.clientForm.phone = formatted;
  }

  // ═══════════════════════════════════════════════════════════
  // УТИЛИТЫ
  // ═══════════════════════════════════════════════════════════

  resetForm() {
    this.currentStep = 'trainer';
    this.selectedTrainer = null;
    this.selectedService = null;
    this.selectedDate = '';
    this.selectedTime = '';
    this.timeSlots = [];
    this.clientForm = { name: '', phone: '', email: '', message: '', agree: false };
    this.createdBooking = null;
    this.error = null;
    this.isLoading = false;
  }

  close() {
    this.bookingService.closeModal();
  }

  formatDateFull(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });
  }

  formatDateShort(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short'
    });
  }

  clearError() {
    this.error = null;
  }
}
