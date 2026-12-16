import { Component } from '@angular/core';
import { Portfolio } from './pages/portfolio/portfolio';

@Component({
  imports: [Portfolio],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
