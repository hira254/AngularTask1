import { Component } from '@angular/core';
import { StudentCard } from '../student-card/student-card';

@Component({
  selector: 'app-student-list',
  standalone: true,            
  imports: [StudentCard],
  templateUrl: './student-list.html',
  styleUrls: ['./student-list.css']
})
export class StudentList {
   student1 = {id:1, name: 'abc', age: 21, Course: 'Angular Basics' };
  student2 = {id:2, name: 'xyz', age: 22, Course: 'TypeScript' };
}