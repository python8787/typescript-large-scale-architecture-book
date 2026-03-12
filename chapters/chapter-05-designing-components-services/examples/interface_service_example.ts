interface NotificationService {
    send(message: string): void;
}

class EmailNotificationService implements NotificationService {

    send(message: string): void {
        console.log("Sending Email:", message);
    }
}

class SMSNotificationService implements NotificationService {

    send(message: string): void {
        console.log("Sending SMS:", message);
    }
}

const notificationService: NotificationService = new EmailNotificationService();

notificationService.send("Welcome to our platform");