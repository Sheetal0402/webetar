import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { Data as DataService, DashboardStats } from '../../core/services/data';

@Component({
  selector: 'app-dashboard-overview',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dashboard-overview.html',
  styleUrl: './dashboard-overview.scss'
})
export class DashboardOverviewComponent implements OnInit {
  stats: DashboardStats | null = null;

  constructor(
    private dataService: DataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboardStats();
  }

  private loadDashboardStats(): void {
    this.dataService.getDashboardStats().subscribe(stats => {
      this.stats = stats;
    });
  }

  getProgressPercentage(current: number, goal: number): number {
    return Math.min(Math.round((current / goal) * 100), 100);
  }

  getSleepQuality(): string {
    if (!this.stats) return '';
    const hours = this.stats.sleep.current;
    
    if (hours >= 7 && hours <= 9) return 'Good';
    if (hours >= 6 && hours < 7) return 'Fair';
    if (hours > 9) return 'Too Much';
    return 'Poor';
  }

  getSleepQualityIcon(): string {
    const quality = this.getSleepQuality();
    switch (quality) {
      case 'Good': return 'sentiment_satisfied';
      case 'Fair': return 'sentiment_neutral';
      case 'Too Much': return 'sentiment_neutral';
      default: return 'sentiment_dissatisfied';
    }
  }

  addWater(): void {
    if (this.stats && this.stats.waterIntake.current < this.stats.waterIntake.goal) {
      this.stats.waterIntake.current++;
    }
  }

  startMeditation(): void {
    // In a real app, this would start a meditation timer or navigate to a meditation page
    alert('Starting meditation session... 🧘‍♀️');
  }

  logSleep(): void {
    // In a real app, this would open a sleep logging dialog
    alert('Sleep logging feature coming soon! 😴');
  }

  navigateToHabits(): void {
    this.router.navigate(['/dashboard/habits']);
  }

  navigateToJournal(): void {
    this.router.navigate(['/dashboard/journal']);
  }

  navigateToProgress(): void {
    this.router.navigate(['/dashboard/progress']);
  }
}
