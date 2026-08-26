import { ReportFactory, DailyRideReport, RevenueReport, DriverPerformanceReport } from "@/lib/patterns/report/ReportFactory";

test.each([
  ["daily-rides", DailyRideReport],
  ["revenue", RevenueReport],
  ["driver-performance", DriverPerformanceReport]
])("factory creates %s", (type, Klass) => {
  expect(ReportFactory.create(type, [])).toBeInstanceOf(Klass);
});

test("revenue report sums rows", () => {
  expect(ReportFactory.create("revenue", [{amount:100},{amount:250}]).generate().total).toBe(350);
});
