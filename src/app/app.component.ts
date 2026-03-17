// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { WhatsappFloatComponent } from './components/whatsapp-float/whatsapp-float.component';
import { ScrollTopComponent } from './components/scroll-top/scroll-top.component';
import { BookingModalComponent } from './components/booking/booking-modal/booking-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    WhatsappFloatComponent,
    ScrollTopComponent,
    BookingModalComponent
  ],
  template: `
    <app-header></app-header>
    <main>
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
    <app-whatsapp-float></app-whatsapp-float>
    <app-scroll-top></app-scroll-top>

    <!-- Модальное окно онлайн-записи -->
    <app-booking-modal></app-booking-modal>
  `,
  styles: [`
    main {
      min-height: 100vh;
      overflow: hidden;
    }
  `]
})
export class AppComponent {}


// // src/app/app.component.ts
// import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { HeaderComponent } from './components/header/header.component';
// import { FooterComponent } from './components/footer/footer.component';
// import { WhatsappFloatComponent } from './components/whatsapp-float/whatsapp-float.component';
// import { ScrollTopComponent } from './components/scroll-top/scroll-top.component';
//
// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [
//     RouterOutlet,
//     HeaderComponent,
//     FooterComponent,
//     WhatsappFloatComponent,
//     ScrollTopComponent
//   ],
//   template: `
//     <app-header></app-header>
//     <main>
//       <router-outlet></router-outlet>
//     </main>
//     <app-footer></app-footer>
//     <app-whatsapp-float></app-whatsapp-float>
//     <app-scroll-top></app-scroll-top>
//   `,
//   styles: [`
//     main {
//       min-height: 100vh;
//     }
//   `]
// })
// export class AppComponent {}

