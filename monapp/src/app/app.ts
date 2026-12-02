import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkActive, RouterLinkWithHref, RouterLink } from '@angular/router';
import { NotificationDisplay } from './controls/notification-display/notification-display';


@Component({
  imports: [RouterOutlet, RouterLinkActive, RouterLink, NotificationDisplay],
  selector: 'monapp-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

  public readonly title = signal('Mon application');

}
