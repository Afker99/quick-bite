
import { placeOrder } from "./ordering.js";
import { registerNotificationListener } from "./notification.js";
import { registerLoyaltyListener } from "./loyalty.js";

// 1. Register event listeners
registerNotificationListener();
registerLoyaltyListener();

// 2. Customer details
const customer = {
  name: "Afker",
  phone: "0771234567",
  simulateSmsFailure: true,
};

// 3. Selected menu items
const items = [
  "kottu",
  "fried rice",
  "milk tea",
];

// 4. Place order
try {
  const order = placeOrder(
    customer,
    items,
    "4111111111111111"
  );

  console.log("Order successful:", order);

} catch (error) {
  console.error(error.message);
}
