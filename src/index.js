import { placeOrder } from "./ordering.js";
import { registerNotificationListener } from "./notification.js";
import { registerLoyaltyListener } from "./loyalty.js";

registerNotificationListener();
registerLoyaltyListener();

// ------------------------------------------Customer 01
const customer1 = {
  name: "Nimal",
  phone: "0771234567",
  simulateSmsFailure: false,
};

const items1 = ["kottu", "milk tea"];

try {
  const order1 = placeOrder(customer1, items1, "4111222233334444");

  console.log("Order successful:", order1);
} catch (error) {
  console.error(error.message);
}
console.log("\n\n");

// ------------------------------------------Customer 02
const customer2 = {
  name: "Nimal",
  phone: "0771234567",
  simulateSmsFailure: false,
};

const items2 = ["fried rice"];

try {
  const order2 = placeOrder(customer2, items2, "4111222233334444");

  console.log("Order successful:", order2);
} catch (error) {
  console.error(error.message);
}
console.log("\n\n");

// ------------------------------------------Customer 03
const customer3 = {
  name: "Amaya",
  phone: "0719876543",
  simulateSmsFailure: false,
};

const items3 = ["pizza"];

try {
  const order3 = placeOrder(customer3, items3, "4555666677778888");

  console.log("Order successful:", order3);
} catch (error) {
  console.error(error.message);
}
console.log("\n\n");

// ------------------------------------------Customer 04
const customer4 = {
  name: "Kasun",
  phone: "0761112233",
  simulateSmsFailure: false,
};

const items4 = ["kottu"];

try {
  const order4 = placeOrder(customer4, items4, "5123456789012345");

  console.log("Order successful:", order4);
} catch (error) {
  console.error(error.message);
}
console.log("\n\n");

// ------------------------------------------Customer 05
const customer5 = {
  name: "Amaya",
  phone: "0719876543",
  simulateSmsFailure: true,
};

const items5 = ["milk tea"];

try {
  const order5 = placeOrder(customer5, items5, "4555666677778888");

  console.log("Order successful:", order5);
} catch (error) {
  console.error(error.message);
}
