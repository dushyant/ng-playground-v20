import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PocContainerComponent } from './poc-container/poc-container';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PocContainerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
