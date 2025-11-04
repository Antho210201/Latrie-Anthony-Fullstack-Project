import { Routes } from '@angular/router';
import { UserListComponent } from './pages/user-list/user-list';
import { UserFormComponent } from './pages/user-form/user-form';
import { TypeListComponent } from './pages/type-list/type-list';
import { TypeFormComponent } from './pages/type-form/type-form';
import { UserProfileComponent } from './pages/user-profile/user-profile';

export const routes: Routes = [
    { path: '', redirectTo: '/users', pathMatch: 'full' },
    { path: 'users', component: UserListComponent },
    { path: 'users/new', component: UserFormComponent },
    { path: 'users/edit/:id', component: UserFormComponent },
    { path: 'types', component: TypeListComponent },
    { path: 'types/new', component: TypeFormComponent },
    { path: 'types/edit/:id', component: TypeFormComponent },
    { path: 'users/profile/:id', component: UserProfileComponent }
];
