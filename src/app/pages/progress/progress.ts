import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-progress',
  imports: [CommonModule, MatCardModule, MatTabsModule],
  templateUrl: './progress.html',
  styleUrl: './progress.scss'
})
export class ProgressComponent {

}
