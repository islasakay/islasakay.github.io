import { makeAutoObservable } from 'mobx';

export interface ContactInfo {
  email: string;
  phone: string;
  officeAddress: string;
  officeHours: string;
}

export interface Schedule {
  id: string;
  route: string;
  departure: string;
  arrival: string;
  frequency: string;
}

class SettingsStore {
  contactInfo: ContactInfo = {
    email: 'info@islasakay.com',
    phone: '+63 912 345 6789',
    officeAddress: 'Binangonan Port Complex\nBinangonan, Rizal 1940\nPhilippines',
    officeHours: 'Mon-Fri, 8:00 AM - 5:00 PM',
  };

  schedules: Schedule[] = [
    { 
      id: '1',
      route: 'Binangonan → Talim Island', 
      departure: '6:00 AM', 
      arrival: '6:30 AM', 
      frequency: 'Daily' 
    },
    { 
      id: '2',
      route: 'Binangonan → Talim Island', 
      departure: '8:00 AM', 
      arrival: '8:30 AM', 
      frequency: 'Daily' 
    },
    { 
      id: '3',
      route: 'Talim Island → Binangonan', 
      departure: '7:00 AM', 
      arrival: '7:30 AM', 
      frequency: 'Daily' 
    },
    { 
      id: '4',
      route: 'Talim Island → Binangonan', 
      departure: '5:00 PM', 
      arrival: '5:30 PM', 
      frequency: 'Daily' 
    },
  ];

  constructor() {
    makeAutoObservable(this);
    this.loadFromLocalStorage();
  }

  // Load settings from localStorage
  loadFromLocalStorage() {
    const savedContact = localStorage.getItem('settings_contact');
    const savedSchedules = localStorage.getItem('settings_schedules');

    if (savedContact) {
      this.contactInfo = JSON.parse(savedContact);
    }

    if (savedSchedules) {
      this.schedules = JSON.parse(savedSchedules);
    }
  }

  // Update contact info
  updateContactInfo(contactInfo: ContactInfo) {
    this.contactInfo = contactInfo;
    localStorage.setItem('settings_contact', JSON.stringify(contactInfo));
  }

  // Update schedules
  updateSchedules(schedules: Schedule[]) {
    this.schedules = schedules;
    localStorage.setItem('settings_schedules', JSON.stringify(schedules));
  }

  // Add schedule
  addSchedule(schedule: Omit<Schedule, 'id'>) {
    const newSchedule: Schedule = {
      ...schedule,
      id: Date.now().toString(),
    };
    this.schedules.push(newSchedule);
    localStorage.setItem('settings_schedules', JSON.stringify(this.schedules));
  }

  // Update schedule
  updateSchedule(id: string, schedule: Partial<Schedule>) {
    const index = this.schedules.findIndex(s => s.id === id);
    if (index !== -1) {
      this.schedules[index] = { ...this.schedules[index], ...schedule };
      localStorage.setItem('settings_schedules', JSON.stringify(this.schedules));
    }
  }

  // Delete schedule
  deleteSchedule(id: string) {
    this.schedules = this.schedules.filter(s => s.id !== id);
    localStorage.setItem('settings_schedules', JSON.stringify(this.schedules));
  }
}

export default SettingsStore;
