import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CommonModule } from '@angular/common';

export interface DialogData {
  isEditing: boolean;
  habit?: any;
}

@Component({
  selector: 'app-add-habit-dialog',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  templateUrl: './add-habit-dialog.html',
  styleUrl: './add-habit-dialog.scss'
})
export class AddHabitDialogComponent implements OnInit {
  habitForm!: FormGroup;
  isLoading = false;
  isEditing = false;

  iconOptions = [
    { value: 'local_drink', label: 'Water' },
    { value: 'fitness_center', label: 'Exercise' },
    { value: 'self_improvement', label: 'Meditation' },
    { value: 'menu_book', label: 'Reading' },
    { value: 'bedtime', label: 'Sleep' },
    { value: 'restaurant', label: 'Healthy Eating' },
    { value: 'directions_walk', label: 'Walking' },
    { value: 'psychology', label: 'Mental Health' },
    { value: 'music_note', label: 'Music' },
    { value: 'spa', label: 'Relaxation' }
  ];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddHabitDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {
    this.isEditing = data.isEditing;
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.habitForm = this.fb.group({
      name: [this.data.habit?.name || '', Validators.required],
      goal: [this.data.habit?.goal || '', Validators.required],
      frequency: [this.data.habit?.frequency || 'Daily', Validators.required],
      icon: [this.data.habit?.icon || '', Validators.required]
    });
  }

  selectIcon(iconValue: string): void {
    this.habitForm.patchValue({ icon: iconValue });
  }

  onSave(): void {
    if (this.habitForm.valid) {
      this.isLoading = true;
      setTimeout(() => {
        this.dialogRef.close(this.habitForm.value);
      }, 500);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
