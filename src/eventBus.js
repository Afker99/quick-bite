const listeners = {};

// TODO 1: Implement subscribe()
// Register a callback under the event name.


// TODO 2: Implement publish()
// Find all callbacks registered for the event.
// Execute each callback and pass the event data.
// Handle errors so one failed listener
// does not prevent other listeners from running.


// TODO 3: Export both functions.


// Register a function to listen for an event
function subscribe(eventName, callback) {
  if (!listeners[eventName]) {
    listeners[eventName] = [];
  }

  listeners[eventName].push(callback);
}

// Announce an event and notify its listeners
function publish(eventName, data) {
  const eventListeners = listeners[eventName] || [];

  eventListeners.forEach((callback) => {
    try {
      callback(data);
    } catch (error) {
      console.error("Event listener failed:", error.message);
    }
  });
}

export { subscribe, publish };
