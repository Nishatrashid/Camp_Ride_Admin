export class DailyRideReport {
  constructor(rows) { this.rows = rows; }
  generate() { return { type:"Daily Ride Report", rows:this.rows, count:this.rows.length }; }
}

export class RevenueReport {
  constructor(rows) { this.rows = rows; }
  generate() {
    return {
      type:"Revenue Report",
      total:this.rows.reduce((sum, row) => sum + Number(row.amount || row.fare || 0), 0)
    };
  }
}

export class DriverPerformanceReport {
  constructor(rows) { this.rows = rows; }
  generate() { return { type:"Driver Performance Report", count:this.rows.length }; }
}

export class ReportFactory {
  static create(type, rows) {
    if (type === "daily-rides") return new DailyRideReport(rows);
    if (type === "revenue") return new RevenueReport(rows);
    if (type === "driver-performance") return new DriverPerformanceReport(rows);
    throw new Error("Unsupported report type.");
  }
}
