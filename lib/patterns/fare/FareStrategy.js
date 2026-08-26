export class FareStrategy {
  calculate() {
    throw new Error("calculate() must be implemented.");
  }
}

export class StandardFareStrategy extends FareStrategy {
  calculate({ distanceKm, waitingMinutes = 0 }) {
    return 50 + distanceKm * 20 + waitingMinutes * 2 + 10;
  }
}

export class SurgeFareStrategy extends FareStrategy {
  constructor(multiplier = 1.5) {
    super();
    this.multiplier = multiplier;
  }

  calculate({ distanceKm, waitingMinutes = 0 }) {
    return Number(((50 + distanceKm * 20 + waitingMinutes * 2) * this.multiplier + 10).toFixed(2));
  }
}

export class FareCalculator {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  calculate(input) {
    if (input.distanceKm < 0 || input.waitingMinutes < 0) {
      throw new Error("Distance and waiting time cannot be negative.");
    }
    return this.strategy.calculate(input);
  }
}
