import { Routes } from '@angular/router';
import { Home } from './home/home';
import { MyStudent } from './my-student/my-student';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'student', component: MyStudent }
];
