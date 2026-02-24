import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { StudentListComponent } from './components/student-list/student-list.component';
import { TeacherListComponent } from './components/teacher-list/teacher-list.component';
import { PaymentFeeComponent } from './components/payment-fee/payment-fee.component';

const routes: Routes = [
 {
    path: '',
    redirectTo: 'student',
    pathMatch: 'full'
  },
  {
    path: 'student',
    component: StudentListComponent
  },
  {
    path: 'teacher',
    component: TeacherListComponent
  },
  {
    path: 'fee',
    component: PaymentFeeComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
