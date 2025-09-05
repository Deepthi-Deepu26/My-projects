import { LightningElement, track } from 'lwc';

export default class TimeSelector extends LightningElement {
    @track selectedHour = '';
    @track selectedMinute = '';
    @track selectedAmpm = '';

    // Hours (1–12)
    get hourOptions() {
        return Array.from({ length: 12 }, (_, i) => {
            let val = i + 1;
            return { label: val.toString(), value: val.toString() };
        });
    }

    // Minutes (00–59)
    get minuteOptions() {
        return Array.from({ length: 60 }, (_, i) => {
            let val = i.toString().padStart(2, '0');
            return { label: val, value: val };
        });
    }

    // AM/PM options
    get ampmOptions() {
        return [
            { label: 'AM', value: 'AM' },
            { label: 'PM', value: 'PM' }
        ];
    }

    handleHourChange(event) {
        this.selectedHour = event.detail.value;
        this.fireTimeChange();
    }

    handleMinuteChange(event) {
        this.selectedMinute = event.detail.value;
        this.fireTimeChange();
    }

    handleAmpmChange(event) {
        this.selectedAmpm = event.detail.value;
        this.fireTimeChange();
    }

    // Send selected time to parent (alarmSetter)
    fireTimeChange() {
        const detail = {
            hour: this.selectedHour,
            minute: this.selectedMinute,
            ampm: this.selectedAmpm
        };
        this.dispatchEvent(new CustomEvent('timechange', { detail }));
    }
}
