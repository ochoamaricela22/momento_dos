export const products = [
  {
    id: 1,
    name: 'Camiseta Básica Urban',
    description: 'Algodón 100% orgánico',
    price: 29,
    icon: '👕',
  },
  {
    id: 2,
    name: 'Jeans Slim Fit',
    description: 'Denim premium stretch',
    price: 69,
    icon: '👖',
  },
  {
    id: 3,
    name: 'Sudadera Oversize',
    description: 'Algodón French Terry',
    price: 55,
    icon: '🧥',
  },
  {
    id: 4,
    name: 'Chaqueta Bomber',
    description: 'Nylon resistente al agua',
    price: 119,
    icon: '🧣',
  },
  {
    id: 5,
    name: 'Gorra Snapback',
    description: 'Bordado premium',
    price: 35,
    icon: '🧢',
  },
  {
    id: 6,
    name: 'Zapatillas Urban',
    description: 'Suela de goma antideslizante',
    price: 95,
    icon: '👟',
  },
]

export const getProducts = () => Promise.resolve(products)