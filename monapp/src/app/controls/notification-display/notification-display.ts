import { Component, inject } from '@angular/core';
import { NotificationService } from '../../services/notification-service';

@Component({
  imports: [],
  selector: 'monapp-notification-display',
  styleUrl: './notification-display.scss',
  templateUrl: './notification-display.html',
})
export class NotificationDisplay {
  public notificationService=inject(NotificationService)
}
