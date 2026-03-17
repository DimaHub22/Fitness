// src/app/components/cta/cta.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cta.component.html',
  styleUrls: ['./cta.component.scss']
})
export class CtaComponent {
  env = environment;

  formData = {
    name: '',
    email: '',
    phone: ''
  };

  submitForm() {
    if (!this.formData.name || !this.formData.phone) {
      alert('Please fill in your name and phone number');
      return;
    }

    const message = encodeURIComponent(
      `🏋️ New Membership Inquiry\n\n` +
      `Name: ${this.formData.name}\n` +
      `Email: ${this.formData.email || 'Not provided'}\n` +
      `Phone: ${this.formData.phone}`
    );

    window.open(`https://wa.me/${this.env.whatsapp}?text=${message}`, '_blank');
    this.formData = { name: '', email: '', phone: '' };
  }
}
