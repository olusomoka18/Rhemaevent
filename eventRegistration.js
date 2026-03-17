// eventRegistration.js

class EventRegistration {
    constructor(eventName, eventDate) {
        this.eventName = eventName;
        this.eventDate = eventDate;
        this.registrants = [];
    }
    register(user) {
        const registration = {
            user,
            timestamp: new Date().toISOString(),
        };
        this.registrants.push(registration);
        this.notify(user);
    }
    notify(user) {
        console.log(`Notification: ${user} has registered for ${this.eventName} on ${this.eventDate}.`);
    }
    getRegistrants() {
        return this.registrants;
    }
}

// Example usage:
const event = new EventRegistration('Tech Conference 2026', '2026-05-20');
event.register('john.doe@example.com');
event.register('jane.smith@example.com');
console.log(event.getRegistrants());