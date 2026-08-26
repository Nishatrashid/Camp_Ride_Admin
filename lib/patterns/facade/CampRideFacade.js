import { DriverService } from "@/services/DriverService";
import { PassengerService } from "@/services/PassengerService";
import { RideService } from "@/services/RideService";
import { PaymentService } from "@/services/PaymentService";
import { ComplaintService } from "@/services/ComplaintService";

/**
 * Facade Pattern:
 * gives the UI a simple API instead of raw Supabase calls.
 */
export class CampRideFacade {
  constructor() {
    this.drivers = new DriverService();
    this.passengers = new PassengerService();
    this.rides = new RideService();
    this.payments = new PaymentService();
    this.complaints = new ComplaintService();
  }

  async getDashboardData() {
    const [drivers, passengers, rides, payments, complaints] = await Promise.all([
      this.drivers.getAll(),
      this.passengers.getAll(),
      this.rides.getAll(),
      this.payments.getAll(),
      this.complaints.getAll()
    ]);
    return { drivers, passengers, rides, payments, complaints };
  }
}
