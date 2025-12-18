import React, { useState } from 'react';

const CartCheckout = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Elegant Silver Ring', price: 89.99, quantity: 1, image: '💍' },
    { id: 2, name: 'Delicate Necklace', price: 129.99, quantity: 2, image: '📿' },
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== id));
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-text mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map(item => (
              <div key={item.id} className="bg-white rounded-2xl p-6 shadow-soft">
                <div className="flex items-center space-x-6">
                  <div className="w-20 h-20 bg-linear-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center text-3xl">
                    {item.image}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-text mb-2">{item.name}</h3>
                    <p className="text-primary font-bold">${item.price}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-gray-300 rounded-full">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-2 text-text hover:bg-gray-100 rounded-l-full"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 text-text">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-2 text-text hover:bg-gray-100 rounded-r-full"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => updateQuantity(item.id, 0)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-warmwhite rounded-2xl p-6 shadow-soft h-fit text-center text-white">
            <h2 className="text-2xl font-serif font-bold mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-text-light">Subtotal</span>
                <span className="text-text font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-light">Shipping</span>
                <span className="text-text font-semibold">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-light">Tax</span>
                <span className="text-text font-semibold">${tax.toFixed(2)}</span>
              </div>
              <hr className="border-gray-200" />
              <div className="flex justify-between text-xl font-bold">
                <span className="text-text">Total</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full bg-accent text-white py-4 rounded-full font-semibold hover:bg-accent-alt transition-colors duration-300 mb-4">
              Proceed to Checkout
            </button>

            <div className="text-center text-sm text-text-light">
              Secure checkout powered by SSL encryption
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartCheckout;
