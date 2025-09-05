import { LightningElement, track } from 'lwc';

export default class AlarmSetter extends LightningElement {
    @track alarmTime = '';

    handleTimeChange(event) {
        const { hour, minute, ampm } = event.detail;
        if (hour && minute && ampm) {
            this.alarmTime = `${hour}:${minute} ${ampm}`;
        }
    }

    // Compare with current time
    connectedCallback() {
        setInterval(() => {
            if (this.alarmTime) {
                const now = new Date();
                let hours = now.getHours();
                const minutes = now.getMinutes().toString().padStart(2, '0');
                const ampm = hours >= 12 ? 'PM' : 'AM';
                hours = hours % 12 || 12;
                const currentTime = `${hours}:${minutes} ${ampm}`;

                if (currentTime === this.alarmTime) {
                    alert(`⏰ Time's up! Alarm for ${this.alarmTime}`);
                    this.alarmTime = ''; // reset after ringing
                }
            }
        }, 1000);
    }
}
