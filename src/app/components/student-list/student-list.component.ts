import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Item } from 'src/app/models/item';
import { ITEMS } from 'src/app/models/item-list';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {

   listItems = ITEMS;
   @Input() childItem = '';
   @Output() sendToParent: EventEmitter<Item> = new EventEmitter<Item>();
   @Input() students: {
       name: string, 
       age: number }[] = [];

  employees : { name: string, age: number }[] = [];



  constructor(private http: HttpClient) {}

  selectStudent(student: Item) {
    this.sendToParent.emit(student); 
  }

   ngOnInit(): void {
    this.getJsonData();
    
  }

  getJsonData(){
    this.http.get<{name: string, age: number }[]>('assets/employee.json')
      .subscribe(data => {
        this.employees = data;
      }, error => {
        console.error('Error loading JSON', error);
      });

  }

  saveEmployee() {
  this.http.post('http://localhost:8080/employees', this.employees)
    .subscribe(res => {
      console.log('Saved successfully', res);
    });
}
}
