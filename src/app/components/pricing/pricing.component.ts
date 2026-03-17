// src/app/components/pricing/pricing.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.scss']
})
export class PricingComponent {
  env = environment;

  plans = [
    {
      name: 'Старт',
      price: '3 900',
      period: 'месяц',
      description: 'Идеально для начинающих',
      popular: false,
      features: [
        { text: 'Тренажёрный зал', included: true },
        { text: 'Кардио зона', included: true },
        { text: 'Раздевалки и душевые', included: true },
        { text: 'Групповые программы', included: false },
        { text: 'Бассейн и аквазона', included: false },
        { text: 'SPA и сауна', included: false },
        { text: 'Персональный тренер', included: false },
        { text: 'Заморозка карты', included: false }
      ]
    },
    {
      name: 'Оптимальный',
      price: '5 900',
      period: 'месяц',
      description: 'Самый популярный выбор',
      popular: true,
      features: [
        { text: 'Тренажёрный зал', included: true },
        { text: 'Кардио зона', included: true },
        { text: 'Раздевалки и душевые', included: true },
        { text: 'Групповые программы', included: true },
        { text: 'Бассейн и аквазона', included: true },
        { text: 'SPA и сауна', included: false },
        { text: 'Персональный тренер', included: false },
        { text: 'Заморозка 14 дней', included: true }
      ]
    },
    {
      name: 'Премиум',
      price: '9 900',
      period: 'месяц',
      description: 'Максимум возможностей',
      popular: false,
      features: [
        { text: 'Тренажёрный зал', included: true },
        { text: 'Кардио зона', included: true },
        { text: 'Раздевалки и душевые', included: true },
        { text: 'Все групповые программы', included: true },
        { text: 'Бассейн и аквазона', included: true },
        { text: 'SPA, сауна, хаммам', included: true },
        { text: '4 персональные тренировки', included: true },
        { text: 'Заморозка 30 дней', included: true }
      ]
    }
  ];

  annualPlans = [
    {
      name: 'Годовой Старт',
      price: '35 000',
      oldPrice: '46 800',
      period: 'год',
      discount: '-25%'
    },
    {
      name: 'Годовой Оптимальный',
      price: '53 000',
      oldPrice: '70 800',
      period: 'год',
      discount: '-25%'
    },
    {
      name: 'Годовой Премиум',
      price: '89 000',
      oldPrice: '118 800',
      period: 'год',
      discount: '-25%'
    }
  ];

  selectedPeriod: 'monthly' | 'annual' = 'monthly';

  selectPeriod(period: 'monthly' | 'annual') {
    this.selectedPeriod = period;
  }

  openBooking(planName: string) {
    const message = encodeURIComponent(
      `🏋️ Заявка на абонемент\n\n` +
      `Тариф: ${planName}\n` +
      `Прошу связаться для оформления`
    );
    window.open(`https://wa.me/${this.env.whatsapp}?text=${message}`, '_blank');
  }
}
