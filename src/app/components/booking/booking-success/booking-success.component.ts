
// src/app/components/booking/booking-success/booking-success.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Trainer, Service, CreatedBooking } from '../../../services/booking.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-booking-success',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-success.component.html',
  styleUrl: './booking-success.component.scss'
})
export class BookingSuccessComponent {
  @Input() booking!: CreatedBooking;
  @Input() trainer!: Trainer;
  @Input() service!: Service;
  @Output() close = new EventEmitter<void>();

  phone = environment.phone;
  phoneClean = environment.phoneClean;
  whatsapp = environment.whatsapp;

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  closeModal() {
    this.close.emit();
  }

  addToGoogleCalendar() {
    const { date, time } = this.booking.bookingData;
    const startDate = new Date(`${date}T${time}:00`);
    const endDate = new Date(startDate.getTime() + this.service.duration * 60000);

    const formatGoogleDate = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${this.service.name} - BIOМЕХАНИКА`,
      dates: `${formatGoogleDate(startDate)}/${formatGoogleDate(endDate)}`,
      details: `Тренер: ${this.trainer.name}\nКод бронирования: ${this.booking.confirmationCode}`,
      location: environment.address
    });

    window.open(`https://calendar.google.com/calendar/render?${params}`, '_blank');
  }

  downloadICS() {
    const { date, time } = this.booking.bookingData;
    const startDate = new Date(`${date}T${time}:00`);
    const endDate = new Date(startDate.getTime() + this.service.duration * 60000);

    const formatICSDate = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:${formatICSDate(startDate)}
DTEND:${formatICSDate(endDate)}
SUMMARY:${this.service.name} - BIOМЕХАНИКА
DESCRIPTION:Тренер: ${this.trainer.name}\\nКод бронирования: ${this.booking.confirmationCode}
LOCATION:${environment.address}
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `booking-${this.booking.confirmationCode}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  }
}
