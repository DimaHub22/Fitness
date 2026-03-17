// src/app/components/booking/booking-calendar/booking-calendar.component.ts
import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../../services/booking.service';

interface CalendarDay {
  date: string;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isPast: boolean;
  isBusy: boolean;
  isSelected: boolean;
}

@Component({
  selector: 'app-booking-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-calendar.component.html',
  styleUrls: ['./booking-calendar.component.scss']
})
export class BookingCalendarComponent implements OnInit, OnChanges {
  @Input() trainerId!: number;
  @Input() selectedDate: string = '';
  @Output() dateSelected = new EventEmitter<string>();

  weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  monthNames = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  currentYear!: number;
  currentMonth!: number;
  calendarDays: CalendarDay[] = [];
  busyDates: string[] = [];

  private today = new Date();

  constructor(private bookingService: BookingService) {}

  ngOnInit() {
    this.currentYear = this.today.getFullYear();
    this.currentMonth = this.today.getMonth();
    this.loadBusyDates();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['trainerId'] && !changes['trainerId'].firstChange) {
      this.loadBusyDates();
    }
  }

  get canGoPrev(): boolean {
    const today = new Date();
    return !(this.currentYear === today.getFullYear() && this.currentMonth === today.getMonth());
  }

  loadBusyDates() {
    const monthStr = `${this.currentYear}-${String(this.currentMonth + 1).padStart(2, '0')}`;
    this.bookingService.getBusyDates(this.trainerId, monthStr).subscribe(dates => {
      this.busyDates = dates;
      this.generateCalendar();
    });
  }

  generateCalendar() {
    this.calendarDays = [];

    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
    const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);

    // День недели первого дня (0 = воскресенье, переводим в пн = 0)
    let startDay = firstDay.getDay() - 1;
    if (startDay < 0) startDay = 6;

    // Дни предыдущего месяца
    const prevMonthLastDay = new Date(this.currentYear, this.currentMonth, 0).getDate();
    for (let i = startDay - 1; i >= 0; i--) {
      const day = prevMonthLastDay - i;
      const date = new Date(this.currentYear, this.currentMonth - 1, day);
      this.calendarDays.push(this.createDay(date, false));
    }

    // Дни текущего месяца
    for (let day = 1; day <= lastDay.getDate(); day++) {
      const date = new Date(this.currentYear, this.currentMonth, day);
      this.calendarDays.push(this.createDay(date, true));
    }

    // Дни следующего месяца
    const remaining = 42 - this.calendarDays.length;
    for (let day = 1; day <= remaining; day++) {
      const date = new Date(this.currentYear, this.currentMonth + 1, day);
      this.calendarDays.push(this.createDay(date, false));
    }
  }

  createDay(date: Date, isCurrentMonth: boolean): CalendarDay {
    const dateStr = this.formatDate(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return {
      date: dateStr,
      day: date.getDate(),
      isCurrentMonth,
      isToday: date.toDateString() === today.toDateString(),
      isPast: date < today,
      isBusy: this.busyDates.includes(dateStr),
      isSelected: dateStr === this.selectedDate
    };
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  selectDate(day: CalendarDay) {
    if (!day.isCurrentMonth || day.isPast || day.isBusy) return;

    this.calendarDays.forEach(d => d.isSelected = false);
    day.isSelected = true;
    this.dateSelected.emit(day.date);
  }

  prevMonth() {
    if (!this.canGoPrev) return;

    this.currentMonth--;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
    this.loadBusyDates();
  }

  nextMonth() {
    this.currentMonth++;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
    this.loadBusyDates();
  }
}
