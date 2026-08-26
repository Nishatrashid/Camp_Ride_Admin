export class PaymentGateway {
  async pay() { throw new Error("pay() must be implemented."); }
  async refund() { throw new Error("refund() must be implemented."); }
}

export class BkashAdapter extends PaymentGateway {
  constructor(api) { super(); this.api = api; }
  async pay(request) {
    const result = await this.api.createPayment(request);
    return { success:result.statusCode === "0000", transactionId:result.paymentID };
  }
}

export class NagadAdapter extends PaymentGateway {
  constructor(api) { super(); this.api = api; }
  async pay(request) {
    const result = await this.api.pay(request);
    return { success:result.status === "Success", transactionId:result.transactionId };
  }
}

export class StripeAdapter extends PaymentGateway {
  constructor(api) { super(); this.api = api; }
  async pay(request) {
    const result = await this.api.createPaymentIntent({
      amount:Math.round(request.amount * 100),
      currency:request.currency || "bdt"
    });
    return { success:result.status === "succeeded", transactionId:result.id };
  }
}
