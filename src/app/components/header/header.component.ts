// // src/app/components/header/header.component.ts
// import { Component, HostListener } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { environment } from '../../../environments/environment';
// import { BookingService } from '../../services/booking.service';
//
// @Component({
//   selector: 'app-header',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './header.component.html',
//   styleUrls: ['./header.component.scss']
// })
// export class HeaderComponent {
//   env = environment;
//   isScrolled = false;
//   isMobileMenuOpen = false;
//
//   navLinks = [
//     { label: 'О клубе', id: 'about' },
//     { label: 'Услуги', id: 'services' },
//     { label: '3D-тур', id: 'tour' },
//     { label: 'Расписание', id: 'schedule' },
//     { label: 'Тренеры', id: 'trainers' },
//     { label: 'Цены', id: 'pricing' },
//     { label: 'Отзывы', id: 'testimonials' },
//     { label: 'Контакты', id: 'contacts' }
//   ];
//
//   constructor(private bookingService: BookingService) {}
//
//   @HostListener('window:scroll')
//   onScroll() {
//     this.isScrolled = window.scrollY > 50;
//   }
//
//   toggleMobileMenu() {
//     this.isMobileMenuOpen = !this.isMobileMenuOpen;
//     document.body.style.overflow = this.isMobileMenuOpen ? 'hidden' : '';
//   }
//
//   closeMobileMenu() {
//     this.isMobileMenuOpen = false;
//     document.body.style.overflow = '';
//   }
//
//   scrollTo(id: string) {
//     this.closeMobileMenu();
//     const element = document.getElementById(id);
//     if (element) {
//       const offset = 80;
//       const top = element.getBoundingClientRect().top + window.scrollY - offset;
//       window.scrollTo({ top, behavior: 'smooth' });
//     }
//   }
//
//   // Открытие модального окна записи
//   openBooking() {
//     this.closeMobileMenu();
//     this.bookingService.openModal();
//   }
// }

// src/app/components/header/header.component.ts
import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { environment } from '../../../environments/environment';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  env = environment;
  isScrolled = false;
  isMobileMenuOpen = false;

  navLinks = [
    { id: 'about', label: 'О клубе' },
    { id: 'services', label: 'Услуги' },
    { id: 'trainers', label: 'Тренеры' },
    { id: 'pricing', label: 'Цены' },
    { id: 'contacts', label: 'Контакты' }
  ];

  constructor(private bookingService: BookingService) {}

  ngOnInit() {
    this.checkScroll();
  }

  ngOnDestroy() {
    this.enableBodyScroll();
  }

  @HostListener('window:scroll')
  checkScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  @HostListener('window:resize')
  onResize() {
    // Закрываем меню при ресайзе на десктоп
    if (window.innerWidth >= 1024 && this.isMobileMenuOpen) {
      this.closeMobileMenu();
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    // Закрываем меню по Escape
    if (event.key === 'Escape' && this.isMobileMenuOpen) {
      this.closeMobileMenu();
    }
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;

    if (this.isMobileMenuOpen) {
      this.disableBodyScroll();
    } else {
      this.enableBodyScroll();
    }
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
    this.enableBodyScroll();
  }

  private disableBodyScroll() {
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
  }

  private enableBodyScroll() {
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
  }

  scrollTo(sectionId: string) {
    this.closeMobileMenu();

    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerHeight = 80;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  }

  openBooking() {
    this.closeMobileMenu();
    this.bookingService.openModal();
  }
}



// // src/app/components/header/header.component.ts
// import { Component, HostListener } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterModule } from '@angular/router';
// import { environment } from '../../../environments/environment';
//
// @Component({
//   selector: 'app-header',
//   standalone: true,
//   imports: [CommonModule, RouterModule],
//   templateUrl: './header.component.html',
//   styleUrls: ['./header.component.scss']
// })
// export class HeaderComponent {
//   env = environment;
//   scrolled = false;
//   mobileOpen = false;
//
//   navLinks = [
//     { label: 'Главная', id: 'home' },
//     { label: 'О клубе', id: 'about' },
//     { label: 'Услуги', id: 'services' },
//     { label: '3D-тур', id: 'tour' },
//     { label: 'Расписание', id: 'schedule' },
//     { label: 'Тренеры', id: 'trainers' },
//     { label: 'Цены', id: 'pricing' },
//     { label: 'Контакты', id: 'contacts' }
//   ];
//
//   @HostListener('window:scroll')
//   onScroll() {
//     this.scrolled = window.scrollY > 50;
//   }
//
//   toggleMobile() {
//     this.mobileOpen = !this.mobileOpen;
//     document.body.style.overflow = this.mobileOpen ? 'hidden' : '';
//   }
//
//   closeMobile() {
//     this.mobileOpen = false;
//     document.body.style.overflow = '';
//   }
//
//   scrollTo(id: string) {
//     this.closeMobile();
//     const element = document.getElementById(id);
//     if (element) {
//       const offset = 80;
//       const top = element.getBoundingClientRect().top + window.scrollY - offset;
//       window.scrollTo({ top, behavior: 'smooth' });
//     }
//   }
// }
