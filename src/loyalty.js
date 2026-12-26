
import { subscribe } from "./eventBus.js";

// Store customer loyalty points
const loyaltyPoints = {};

// Register Loyalty as an OrderPlaced listener
function registerLoyaltyListener() {
  subscribe("OrderPlaced", (order) => {
    const pointsEarned = Math.floor(order.total / 100);

    // Initialise the customer's points if necessary
    if (!loyaltyPoints[order.customer]) {
      loyaltyPoints[order.customer] = 0;
    }

    // Add newly earned points
    loyaltyPoints[order.customer] += pointsEarned;

    console.log(
      `Loyalty: ${order.customer} earned ${pointsEarned} points`
    );
  });
}

// Get one customer's points
function getLoyaltyPoints(customer) {
  return loyaltyPoints[customer] || 0;
}

// Get all customers' points
function getAllLoyaltyPoints() {
  return { ...loyaltyPoints };
}

export {
  registerLoyaltyListener,
  getLoyaltyPoints,
  getAllLoyaltyPoints,
};
