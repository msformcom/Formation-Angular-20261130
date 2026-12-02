import { Service, signal } from '@angular/core';
import { timeout } from 'rxjs';

export interface Notification{
    message:string;
    criticite: "danger" | "success" | "warning";
    timeout?:number;
} 

@Service()
export class NotificationService {
    // Notifications courantes
    notifications=signal<Notification[]>([]);

    addNotification(notification:Notification){
        this.notifications.update(c=>[...c,notification]);
    
        if(notification.timeout){
            setTimeout(() => {
                // j'enlève la notification
                this.notifications.set(this.notifications().filter(n=>n!=notification));
            }, notification.timeout);
        }
    }
}
