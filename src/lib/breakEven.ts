/** Break-even maths for one order. Returns null when an order leaves nothing to pay for ads. */
export const breakEven = (price: number, cost: number, budget: number) => {
  const maxCostPerOrder = price - cost;
  if (maxCostPerOrder <= 0) return null;
  return {
    maxCostPerOrder,
    // Rounded up, so that the displayed return is never below the real break-even point.
    roas: Math.ceil((price / maxCostPerOrder) * 100 - 1e-9) / 100,
    orders: Math.ceil(budget / maxCostPerOrder - 1e-9),
  };
};
