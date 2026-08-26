import {
  FareCalculator,
  StandardFareStrategy,
  SurgeFareStrategy
} from "@/lib/patterns/fare/FareStrategy";

describe("Fare Strategy parameterized tests", () => {
  test.each([
    [0,0,60],
    [5,0,160],
    [10,5,270]
  ])("standard fare %dkm, %dmin => %d", (distanceKm, waitingMinutes, expected) => {
    const calculator = new FareCalculator(new StandardFareStrategy());
    expect(calculator.calculate({ distanceKm, waitingMinutes })).toBe(expected);
  });

  test.each([
    [5,0,235],
    [10,5,400]
  ])("2x surge %dkm, %dmin => %d", (distanceKm, waitingMinutes, expected) => {
    const calculator = new FareCalculator(new SurgeFareStrategy(2));
    expect(calculator.calculate({ distanceKm, waitingMinutes })).toBe(expected);
  });
});
