import { Routes } from '@angular/router';
import { Page01 } from './pages/page-01/page-01';
import { Page02 } from './pages/page-02/page-02';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { Page03 } from './pages/page-03/page-03';
import { App } from './app';
import { Page04 } from './pages/page-04/page-04';
import { todosResolver } from './todos-resolver';
import { authGuard, roleGuard } from './auth-guard';
import { Forbidden } from './pages/forbidden/forbidden';

export const routes: Routes = [
  {path:"page-01",component:Page01},
  // {path:"page-02",component:Page02},
  {path:"page-02",loadComponent:()=> import('./pages/page-02/page-02').then(m => m.Page02)},
  {path:"page-03/:firstName",component:Page03},
  // {path:"page-03",component:Page03},
  {path:"page-03",redirectTo:"page-03/defaultValue"},

  {path:"page-04",
    component:Page04,
    resolve:{todos:todosResolver},
    canActivate:[authGuard(),roleGuard('app-admin')]
  },

  {path:"forbidden",component:Forbidden},

  { path: '', redirectTo: '/page-01', pathMatch: 'full' },

  {path:"**",component:PageNotFound},
];
