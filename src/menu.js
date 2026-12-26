const menu = {
  kottu: 1200,
  "fried rice": 1000,
  "milk tea": 250,
};

function getItemPrice(item) {
  item = item.toLowerCase();
  if (!Object.hasOwn(menu, item)) {
    throw new Error(`Sorry, ${item} is not on the menu`);
  }
  return menu[item];
}

function calculateTotal(items) {
  if (items.length === 0) return 0;
  const prices = items.map(getItemPrice);
  const total = prices.reduce((acc, cur) => acc + cur, 0);
  return total;
}

export { getItemPrice, calculateTotal };
