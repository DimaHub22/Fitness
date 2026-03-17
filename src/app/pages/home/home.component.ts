// src/app/pages/home/home.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../components/hero/hero.component';
import { FeaturesComponent } from '../../components/features/features.component';
import { AboutComponent } from '../../components/about/about.component';
import { ServicesComponent } from '../../components/services/services.component';
import { Tour3dComponent } from '../../components/tour3d/tour3d.component';
import { ScheduleComponent } from '../../components/schedule/schedule.component';
import { TrainersComponent } from '../../components/trainers/trainers.component';
import { PricingComponent } from '../../components/pricing/pricing.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';
import { BookingFormComponent } from '../../components/booking-form/booking-form.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    FeaturesComponent,
    AboutComponent,
    ServicesComponent,
    Tour3dComponent,
    ScheduleComponent,
    TrainersComponent,
    PricingComponent,
    TestimonialsComponent,
    BookingFormComponent
  ],
  template: `
    <app-hero></app-hero>
    <app-features></app-features>
    <app-about></app-about>
    <app-services></app-services>
    <app-tour3d></app-tour3d>
    <app-schedule></app-schedule>
    <app-trainers></app-trainers>
    <app-pricing></app-pricing>
    <app-testimonials></app-testimonials>
    <app-booking-form></app-booking-form>
  `,
  styles: []
})
export class HomeComponent {}
