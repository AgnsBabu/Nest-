import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Card } from './pages/bussiness/card/card';
import { Footer } from './footer/footer';
import { Home } from './home/home';
import { Page1 } from './pages/bussiness/card/page1/page1';
import { Page2 } from './pages/bussiness/card/page2/page2';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('project1');
}
