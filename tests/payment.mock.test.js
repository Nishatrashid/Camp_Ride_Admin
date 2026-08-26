import { BkashAdapter, StripeAdapter } from "@/lib/patterns/payment/PaymentGateway";

test("mocked bKash dependency", async () => {
  const api = {
    createPayment:jest.fn().mockResolvedValue({
      statusCode:"0000",
      paymentID:"BK-DEMO-123"
    })
  };
  const result = await new BkashAdapter(api).pay({ amount:180 });
  expect(api.createPayment).toHaveBeenCalled();
  expect(result.success).toBe(true);
  expect(result.transactionId).toBe("BK-DEMO-123");
});

test("mocked Stripe dependency converts amount to paisa/cents-like minor unit", async () => {
  const api = {
    createPaymentIntent:jest.fn().mockResolvedValue({
      status:"succeeded",
      id:"pi_demo"
    })
  };
  const result = await new StripeAdapter(api).pay({ amount:499.5, currency:"bdt" });
  expect(api.createPaymentIntent).toHaveBeenCalledWith({ amount:49950, currency:"bdt" });
  expect(result.success).toBe(true);
});
