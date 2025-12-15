import { Routes } from '@angular/router';

import { Home } from './home/home';
import { Bussiness } from './pages/bussiness/bussiness';
import { Contact } from './pages/contact/contact';

import { Page1 } from './pages/bussiness/card/page1/page1';
import { Page2 } from './pages/bussiness/card/page2/page2';
import { Page3 } from './pages/bussiness/card/page3/page3';
import { Page4 } from './pages/bussiness/card/page4/page4';
import { Page5 } from './pages/bussiness/card/page5/page5';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', component: Home },
  { path: 'bussiness', component: Bussiness },
  { path: 'contact', component: Contact },

  { path: 'page1', component: Page1 },
  { path: 'page2', component: Page2 },
  { path: 'page3', component: Page3 },
  { path: 'page4', component: Page4 },
  { path: 'page5', component: Page5 },

  { path: '**', redirectTo: 'home' }
];


