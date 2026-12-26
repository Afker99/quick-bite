
import { subscribe } from "./eventBus.js";

// Register Notification as an OrderPlaced listener
function registerNotificationListener() {
  subscribe("OrderPlaced", (order) => {
    // Simulate an SMS service failure when requested
    if (order.simulateSmsFailure) {
      throw new Error("SMS service unavailable");
    }

    // Print the SMS confirmation
    console.log(
      `SMS to ${order.phone}: Order ${order.orderNumber} confirmed, total LKR ${order.total}`
    );
  });
}

export { registerNotificationListener };
