
// src/app/components/booking/booking-slots/booking-slots.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimeSlot } from '../../../services/booking.service';

@Component({
  selector: 'app-booking-slots',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-slots.component.html',
  styleUrl: './booking-slots.component.scss'
})
export class BookingSlotsComponent {
  @Input() slots: TimeSlot[] = [];
  @Input() selectedTime: string = '';
  @Input() selectedDate: string = '';
  @Input() duration: number = 60;
  @Output() timeSelected = new EventEmitter<string>();

  get availableCount(): number {
    return this.slots.filter(s => s.available).length;
  }

  selectSlot(slot: TimeSlot) {
    if (slot.available) {
      this.timeSelected.emit(slot.time);
    }
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long'
    });
  }

  getSlotWord(count: number): string {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
      return 'слотов';
    }

    if (lastDigit === 1) return 'слот';
    if (lastDigit >= 2 && lastDigit <= 4) return 'слота';
    return 'слотов';
  }
}
