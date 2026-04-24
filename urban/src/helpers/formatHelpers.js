export const formatPrice = (price) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(price)

export const truncate = (text, maxLength = 80) =>
  text.length > maxLength ? text.slice(0, maxLength) + '…' : text