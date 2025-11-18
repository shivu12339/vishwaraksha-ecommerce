export const formatPhoneNumber = (phone) => {
  const cleaned = String(phone).replace(/\D/g, '');
  const match = cleaned.match(/^(\d{5})(\d{5})$/);
  if (match) {
    return `${match[1]}-${match[2]}`;
  }
  return phone;
};

export const formatWeight = (weight) => {
  if (weight >= 1000) {
    return `${(weight / 1000).toFixed(1)} `;
  }
  return `${weight}g`;
};

export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-IN').format(num);
};