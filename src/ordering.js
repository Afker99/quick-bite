import { calculateTotal } from "./menu.js";
import { validatePayment } from "./payment.js";
import { publish } from "./eventBus.js";

// Task 1: Track order numbers
let nextOrderNumber = 1;

// Task 2: Store orders
const orders = [];

// Task 3: Main ordering function
function placeOrder(customer, items, cardNumber) {

  // Task 4: Calculate order total
  const total = calculateTotal(items);

  // Task 5: Validate payment
  validatePayment(cardNumber);

  // Task 6: Create order
  const order = {
    orderNumber: nextOrderNumber,
    customer: customer.name,
    items: items,
    total: total,
    status: "confirmed",
  };

  // Save the order
  orders.push(order);

  // Increment order number
  nextOrderNumber++;

  // Task 7: Publish event
  publish("OrderPlaced", {
    phone: customer.phone,
    orderNumber: order.orderNumber,
    total: order.total,
    simulateSmsFailure: customer.simulateSmsFailure,
    customer: customer.name,
  });

  // Task 8: Return order
  return order;
}

export { placeOrder };