export function formatINR(amount) {
  if (amount === undefined || amount === null || Number.isNaN(Number(amount))) {
    return '₹0';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(Number(amount)));
}

export function getDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function getEstimatedDelivery(pincode = '', express = false) {
  const days = express ? 2 : 5;
  const date = new Date();
  date.setDate(date.getDate() + days);
  const formatted = date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
  const metroPrefixes = ['11', '40', '56', '50', '60', '70', '38', '30', '41'];
  const isMetro = pincode && metroPrefixes.some((p) => pincode.startsWith(p));
  return {
    dateLabel: formatted,
    dispatchType: isMetro || express ? 'Express Insured Delivery' : 'Standard Insured Delivery',
    days: isMetro ? 3 : days,
  };
}
