import { Component, OnInit } from '@angular/core';
import { Item } from 'src/app/models/item';

@Component({
  selector: 'app-teacher-list',
  templateUrl: './teacher-list.component.html',
  styleUrls: ['./teacher-list.component.css']
})
export class TeacherListComponent implements OnInit {

   selectedStudent?: Item;

  constructor() { }

  ngOnInit() {
  }
  onStudentSelected(student: Item) {
    this.selectedStudent = student;
    console.log('Selected Student:', student);
  }

   studentList = [
    { name: 'Rabiul', age: 12 },
    { name: 'Tanvir', age: 13 },
    { name: 'Sadia', age: 11 },
    { name: 'Monalisa', age: 25 }
  ];

}
