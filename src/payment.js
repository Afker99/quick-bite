function validatePayment(cardNumber) {
  if (!cardNumber.startsWith("4")) throw Error("Payment declined");
  return true;
}

export { validatePayment };
