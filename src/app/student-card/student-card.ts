import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-student-card',
  standalone: true,             
  imports: [],
  templateUrl: './student-card.html',
  styleUrls: ['./student-card.css'] 
})
export class StudentCard {
  @Input() id!: number;   
  @Input() name!: string;
  @Input() age!: number;
  @Input() course!: string;
}