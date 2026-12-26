const listeners = {};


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
