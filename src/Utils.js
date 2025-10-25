export const addToCart = (cart, product) => {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    return cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
  } else {
    return [...cart, { ...product, quantity: 1 }];
  }
};

export const removeFromCart = (cart, productId) => {
  return cart.filter(item => item.id !== productId);
};
