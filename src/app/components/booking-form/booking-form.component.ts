// src/app/components/booking-form/booking-form.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.scss']
})
export class BookingFormComponent {
  env = environment;

  formData = {
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
    agree: false
  };

  services = [
    'Гостевой визит',
    'Персональная тренировка',
    'Групповое занятие',
    'Консультация тренера',
    'Аквазона / Бассейн',
    'SPA процедуры',
    'Детский клуб',
    'Другое'
  ];

  submitForm() {
    if (!this.formData.name || !this.formData.phone) {
      alert('Пожалуйста, заполните имя и телефон');
      return;
    }

    if (!this.formData.agree) {
      alert('Пожалуйста, подтвердите согласие на обработку данных');
      return;
    }

    const message = encodeURIComponent(
      `🏋️ Заявка с сайта BIOМЕХАНИКА\n\n` +
      `👤 Имя: ${this.formData.name}\n` +
      `📞 Телефон: ${this.formData.phone}\n` +
      `📧 Email: ${this.formData.email || 'Не указан'}\n` +
      `🎯 Интересует: ${this.formData.service || 'Не выбрано'}\n` +
      `💬 Сообщение: ${this.formData.message || 'Нет'}`
    );

    window.open(`https://wa.me/${this.env.whatsapp}?text=${message}`, '_blank');

    // Reset form
    this.formData = {
      name: '',
      phone: '',
      email: '',
      service: '',
      message: '',
      agree: false
    };
  }
}
