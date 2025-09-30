import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CommonModule } from '@angular/common';
import { Data as DataService, Habit } from '../../core/services/data';
// import { AddHabitDialogComponent } from '../../shared/add-habit-dialog/add-habit-dialog';

@Component({
  selector: 'app-habits',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  templateUrl: './habits.html',
  styleUrl: './habits.scss'
})
export class HabitsComponent implements OnInit {
  habits: Habit[] = [];
  isLoading = false;

  constructor(
    private dataService: DataService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadHabits();
  }

  private loadHabits(): void {
    this.isLoading = true;
    this.dataService.getHabits().subscribe(habits => {
      this.habits = habits;
      this.isLoading = false;
    });
  }

  openAddHabitDialog(): void {
    // const dialogRef = this.dialog.open(AddHabitDialogComponent, {
    //   width: '500px',
    //   data: { isEditing: false }
    // });

    // dialogRef.afterClosed().subscribe(result => {
    //   if (result) {
    //     this.addNewHabit(result);
    //   }
    // });
    alert('Add habit dialog coming soon!');
  }

  private addNewHabit(habitData: any): void {
    this.dataService.addHabit(habitData).subscribe(newHabit => {
      this.habits.push(newHabit);
    });
  }

  toggleHabit(habit: Habit): void {
    habit.completed = !habit.completed;
  }

  editHabit(habit: Habit): void {
    // const dialogRef = this.dialog.open(AddHabitDialogComponent, {
    //   width: '500px',
    //   data: { isEditing: true, habit: { ...habit } }
    // });

    // dialogRef.afterClosed().subscribe(result => {
    //   if (result) {
    //     Object.assign(habit, result);
    //   }
    // });
    alert('Edit habit coming soon!');
  }

  deleteHabit(habit: Habit): void {
    if (confirm('Are you sure you want to delete this habit?')) {
      this.habits = this.habits.filter(h => h.id !== habit.id);
    }
  }

  getCompletedHabitsCount(): number {
    return this.habits.filter(h => h.completed).length;
  }

  getCompletionPercentage(): number {
    if (this.habits.length === 0) return 0;
    return Math.round((this.getCompletedHabitsCount() / this.habits.length) * 100);
  }

  trackByHabitId(index: number, habit: Habit): string {
    return habit.id;
  }
}
