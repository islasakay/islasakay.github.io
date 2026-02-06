import { makeAutoObservable, runInAction } from 'mobx';
import { bookingAPI } from '@/services';
import type { PersonBooking, CargoBooking, CreateBookingForm } from '@/types';

export class BookingStore {
  personBookings: PersonBooking[] = [];
  cargoBookings: CargoBooking[] = [];
  isLoading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  get totalPersonBookings(): number {
    return this.personBookings.length;
  }

  get totalCargoBookings(): number {
    return this.cargoBookings.length;
  }

  get pendingPersonBookings(): PersonBooking[] {
    return this.personBookings.filter(b => b.status === 'pending');
  }

  get confirmedPersonBookings(): PersonBooking[] {
    return this.personBookings.filter(b => b.status === 'confirmed');
  }

  async fetchPersonBookings(filters?: Record<string, any>): Promise<void> {
    this.isLoading = true;
    this.error = null;

    try {
      const bookings = await bookingAPI.getPersonBookings(filters);
      
      runInAction(() => {
        this.personBookings = bookings;
        this.isLoading = false;
      });
    } catch (error: any) {
      runInAction(() => {
        this.error = error.message || 'Failed to fetch person bookings';
        this.isLoading = false;
      });
    }
  }

  async createPersonBooking(data: CreateBookingForm): Promise<{ success: boolean; message: string }> {
    this.isLoading = true;
    this.error = null;

    try {
      const booking = await bookingAPI.createPersonBooking(data);
      
      runInAction(() => {
        this.personBookings.unshift(booking);
        this.isLoading = false;
      });

      return { success: true, message: 'Booking created successfully' };
    } catch (error: any) {
      runInAction(() => {
        this.error = error.message || 'Failed to create booking';
        this.isLoading = false;
      });
      return { success: false, message: this.error || 'Failed to create booking' };
    }
  }

  async fetchCargoBookings(filters?: Record<string, any>): Promise<void> {
    this.isLoading = true;
    this.error = null;

    try {
      const bookings = await bookingAPI.getCargoBookings(filters);
      
      runInAction(() => {
        this.cargoBookings = bookings;
        this.isLoading = false;
      });
    } catch (error: any) {
      runInAction(() => {
        this.error = error.message || 'Failed to fetch cargo bookings';
        this.isLoading = false;
      });
    }
  }

  async createCargoBooking(data: CreateBookingForm): Promise<{ success: boolean; message: string }> {
    this.isLoading = true;
    this.error = null;

    try {
      const booking = await bookingAPI.createCargoBooking(data);
      
      runInAction(() => {
        this.cargoBookings.unshift(booking);
        this.isLoading = false;
      });

      return { success: true, message: 'Cargo booking created successfully' };
    } catch (error: any) {
      runInAction(() => {
        this.error = error.message || 'Failed to create cargo booking';
        this.isLoading = false;
      });
      return { success: false, message: this.error || 'Failed to create cargo booking' };
    }
  }

  async updateBookingStatus(id: string, status: string, type: 'person' | 'cargo'): Promise<void> {
    try {
      await bookingAPI.updateBookingStatus(id, status);
      
      runInAction(() => {
        if (type === 'person') {
          const booking = this.personBookings.find(b => b.id === id);
          if (booking) {
            booking.status = status as any;
          }
        } else {
          const booking = this.cargoBookings.find(b => b.id === id);
          if (booking) {
            booking.status = status as any;
          }
        }
      });
    } catch (error: any) {
      this.error = error.message || 'Failed to update booking status';
      throw error;
    }
  }

  async cancelBooking(id: string, type: 'person' | 'cargo'): Promise<void> {
    try {
      await bookingAPI.cancelBooking(id);
      
      runInAction(() => {
        if (type === 'person') {
          const booking = this.personBookings.find(b => b.id === id);
          if (booking) {
            booking.status = 'cancelled';
          }
        } else {
          const booking = this.cargoBookings.find(b => b.id === id);
          if (booking) {
            booking.status = 'cancelled';
          }
        }
      });
    } catch (error: any) {
      this.error = error.message || 'Failed to cancel booking';
      throw error;
    }
  }

  filterPersonBookingsByStatus(status: string): PersonBooking[] {
    return this.personBookings.filter(b => b.status === status);
  }

  filterCargoBookingsByStatus(status: string): CargoBooking[] {
    return this.cargoBookings.filter(b => b.status === status);
  }

  searchPersonBookings(query: string): PersonBooking[] {
    const lowerQuery = query.toLowerCase();
    return this.personBookings.filter(b =>
      b.passengerName.toLowerCase().includes(lowerQuery) ||
      b.destination.toLowerCase().includes(lowerQuery) ||
      b.origin.toLowerCase().includes(lowerQuery)
    );
  }
}
