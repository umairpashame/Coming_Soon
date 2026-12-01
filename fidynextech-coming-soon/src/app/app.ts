import {
  Component,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private timer?: ReturnType<typeof setInterval>;

  days = '00';
  hours = '00';
  minutes = '00';
  seconds = '00';

  ngOnInit(): void {
    this.updateCountdown();

    if (isPlatformBrowser(this.platformId)) {
      this.timer = setInterval(() => this.updateCountdown(), 1000);
    }
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  private updateCountdown(): void {
    const launchDate = new Date('2027-01-01T00:00:00+05:30').getTime();
    const remaining = Math.max(0, launchDate - Date.now());

    this.days = String(Math.floor(remaining / 86400000)).padStart(2, '0');
    this.hours = String(Math.floor((remaining / 3600000) % 24)).padStart(2, '0');
    this.minutes = String(Math.floor((remaining / 60000) % 60)).padStart(2, '0');
    this.seconds = String(Math.floor((remaining / 1000) % 60)).padStart(2, '0');
  }
}
