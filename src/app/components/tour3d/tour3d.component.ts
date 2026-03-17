// src/app/components/tour3d/tour3d.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-tour3d',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tour3d.component.html',
  styleUrls: ['./tour3d.component.scss']
})
export class Tour3dComponent {
  env = environment;
  tourActive = false;
  safeUrl: SafeResourceUrl;

  zones = [
    { icon: 'fas fa-dumbbell', title: 'Тренажёрный зал', area: '250 м²' },
    { icon: 'fas fa-water', title: 'Аквазона', area: '150 м²' },
    { icon: 'fas fa-spa', title: 'SPA-зона', area: '80 м²' },
    { icon: 'fas fa-users', title: 'Групповые залы', area: '120 м²' }
  ];

  constructor(private sanitizer: DomSanitizer) {
    this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.env.tour3dUrl);
  }

  openTour() {
    this.tourActive = true;
    document.body.style.overflow = 'hidden';
  }

  closeTour() {
    this.tourActive = false;
    document.body.style.overflow = '';
  }
}
