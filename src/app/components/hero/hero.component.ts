// src/app/components/hero/hero.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit, OnDestroy {
  env = environment;
  currentSlide = 0;
  private slideInterval: any;

  slides = [
    {
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80',
      title: 'Фитнес нового поколения'
    },
    {
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1920&q=80',
      title: 'Тренируйтесь с лучшими'
    },
    {
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=80',
      title: 'Достигайте результатов'
    }
  ];

  formData = {
    name: '',
    phone: '',
    agree: false
  };

  isSubmitting = false;

  constructor(private bookingService: BookingService) {}

  ngOnInit() {
    this.startSlideshow();
  }

  ngOnDestroy() {
    this.stopSlideshow();
  }

  startSlideshow() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopSlideshow() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    this.stopSlideshow();
    this.startSlideshow();
  }

  openBooking() {
    this.bookingService.openModal();
  }

  submitForm() {
    if (!this.formData.name.trim() || !this.formData.phone.trim() || !this.formData.agree) {
      return;
    }

    this.isSubmitting = true;

    const message = encodeURIComponent(
      `🏋️ Заявка на бесплатный визит\n\n` +
      `👤 Имя: ${this.formData.name}\n` +
      `📞 Телефон: ${this.formData.phone}`
    );

    window.open(`https://wa.me/${this.env.whatsapp}?text=${message}`, '_blank');

    setTimeout(() => {
      this.formData = { name: '', phone: '', agree: false };
      this.isSubmitting = false;
    }, 1000);
  }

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
    if (value.length > 0) formatted = '+7';
    if (value.length > 1) formatted += ' (' + value.slice(1, 4);
    if (value.length > 4) formatted += ') ' + value.slice(4, 7);
    if (value.length > 7) formatted += '-' + value.slice(7, 9);
    if (value.length > 9) formatted += '-' + value.slice(9, 11);

    this.formData.phone = formatted;
  }
}

// // src/app/components/hero/hero.component.ts
// import { Component, OnInit, OnDestroy } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { environment } from '../../../environments/environment';
//
// @Component({
//   selector: 'app-hero',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './hero.component.html',
//   styleUrls: ['./hero.component.scss']
// })
// export class HeroComponent implements OnInit, OnDestroy {
//   env = environment;
//
//   currentSlide = 0;
//   private slideInterval: any;
//
//   slides = [
//     {
//       image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=85',
//       title: 'Тренажёрный зал'
//     },
//     {
//       image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=85',
//       title: 'Функциональная зона'
//     },
//     {
//       image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1920&q=85',
//       title: 'Кардио зона'
//     },
//     {
//       image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=1920&q=85',
//       title: 'Студия единоборств'
//     }
//   ];
//
//   formData = {
//     name: '',
//     phone: '',
//     agree: false
//   };
//
//   stats = [
//     { value: '600', suffix: 'м²', label: 'Площадь клуба' },
//     { value: '7', suffix: '', label: 'Фитнес-зон' },
//     { value: '20', suffix: '+', label: 'Тренеров' },
//     { value: '2000', suffix: '+', label: 'Членов клуба' }
//   ];
//
//   ngOnInit() {
//     this.startSlideshow();
//   }
//
//   ngOnDestroy() {
//     this.stopSlideshow();
//   }
//
//   startSlideshow() {
//     this.slideInterval = setInterval(() => {
//       this.nextSlide();
//     }, 5000);
//   }
//
//   stopSlideshow() {
//     if (this.slideInterval) {
//       clearInterval(this.slideInterval);
//     }
//   }
//
//   nextSlide() {
//     this.currentSlide = (this.currentSlide + 1) % this.slides.length;
//   }
//
//   prevSlide() {
//     this.currentSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
//   }
//
//   goToSlide(index: number) {
//     this.currentSlide = index;
//     this.stopSlideshow();
//     this.startSlideshow();
//   }
//
//   submitForm() {
//     if (!this.formData.name || !this.formData.phone) {
//       alert('Пожалуйста, заполните имя и телефон');
//       return;
//     }
//
//     if (!this.formData.agree) {
//       alert('Пожалуйста, подтвердите согласие на обработку данных');
//       return;
//     }
//
//     const message = encodeURIComponent(
//       `🏋️ Заявка на гостевой визит\n\n` +
//       `Имя: ${this.formData.name}\n` +
//       `Телефон: ${this.formData.phone}\n\n` +
//       `Акция: ${this.env.promoTitle} ${this.env.promoSubtitle}`
//     );
//
//     window.open(`https://wa.me/${this.env.whatsapp}?text=${message}`, '_blank');
//     this.formData = { name: '', phone: '', agree: false };
//   }
// }
