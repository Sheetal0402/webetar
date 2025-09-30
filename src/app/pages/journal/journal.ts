import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-journal',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './journal.html',
  styleUrl: './journal.scss'
})
export class JournalComponent {

}
