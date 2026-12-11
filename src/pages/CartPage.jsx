import React, { useState } from 'react';
import { Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CartPage() {
  const {
    cart,
    cartSubtotal,
    shippingFee,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    navigate,
    showToast,
  } = useStore();

  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const promoDiscount = discountApplied ? Math.round(cartSubtotal * 0.1) : 0;
  const finalTotal = Math.max(0, cartTotal - promoDiscount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'BROZZO10') {
      setDiscountApplied(true);
      showToast('Promo code BROZZO10 applied (10% off)!');
    } else {
      showToast('Invalid promo code. Try BROZZO10 for 10% off.', 'error');
    }
  };

  const handleDemoCheckout = () => {
    clearCart();
    setDiscountApplied(false);
    setOrderPlaced(true);
    showToast('Demo order placed successfully!');
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#0B0B0B] text-white py-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E50914]">
            YOUR BAG
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase mt-1">
            Shopping Cart
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {orderPlaced ? (
          <div className="bg-[#F3F3F3] rounded-2xl p-10 text-center max-w-lg mx-auto space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h2 className="text-2xl font-bold text-[#0B0B0B]">
              Demo Order Confirmed!
            </h2>
            <p className="text-sm text-[#777777]">
              Thank you for testing the BROZZO × GENZER V1.0 demo checkout. No real
              payment or shipment was processed.
            </p>
            <button
              type="button"
              onClick={() => {
                setOrderPlaced(false);
                navigate('shop');
              }}
              className="px-6 py-3 bg-[#E50914] text-white text-sm font-semibold rounded-md"
            >
              Continue Shopping
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="bg-[#F3F3F3] rounded-2xl p-12 text-center max-w-lg mx-auto space-y-4">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto shadow-sm">
              <ShoppingBag className="w-7 h-7 text-[#E50914]" />
            </div>
            <h2 className="text-xl font-bold text-[#0B0B0B]">
              Your shopping cart is empty
            </h2>
            <p className="text-sm text-[#777777]">
              Add shirts, graphic tees, cargos, hoodies, or jackets to get started.
            </p>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="px-6 py-3 bg-[#E50914] hover:bg-[#C40812] text-white text-sm font-semibold rounded-md inline-flex items-center gap-2 transition-colors"
            >
              <span>Start Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-white border border-neutral-200 rounded-xl"
                >
                  <button
                    type="button"
                    onClick={() => navigate('product', { id: item.productId })}
                    className="w-24 h-24 rounded-lg overflow-hidden bg-[#F3F3F3] shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E50914]">
                      {item.brand}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('product', { id: item.productId })}
                      className="block text-left font-bold text-base text-[#0B0B0B] hover:text-[#E50914] truncate"
                    >
                      {item.name}
                    </button>
                    <p className="text-xs text-[#777777] mt-1">
                      Size: <span className="font-semibold text-[#0B0B0B]">{item.size}</span> ·
                      Colour: <span className="font-semibold text-[#0B0B0B]">{item.color}</span>
                    </p>
                    <p className="text-sm font-bold text-[#0B0B0B] mt-2">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      <span className="text-xs font-normal text-[#777777] ml-2">
                        (₹{item.price.toLocaleString('en-IN')} each)
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <div className="inline-flex items-center border border-neutral-300 rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, -1)}
                        className="px-3 py-1.5 text-sm font-bold hover:bg-[#F3F3F3]"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="px-3 py-1.5 text-sm font-bold min-w-[32px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, 1)}
                        className="px-3 py-1.5 text-sm font-bold hover:bg-[#F3F3F3]"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="p-2 text-[#777777] hover:text-[#E50914] transition-colors"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <div className="bg-[#F3F3F3] rounded-2xl p-6 border border-neutral-200 space-y-5 sticky top-28">
                <h2 className="font-display text-xl font-bold uppercase text-[#0B0B0B]">
                  Order Summary
                </h2>

                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code (try BROZZO10)"
                    className="flex-1 min-w-0 bg-white border border-neutral-300 rounded-md px-3 py-2 text-xs text-[#0B0B0B] focus:outline-none focus:border-[#E50914]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#0B0B0B] hover:bg-[#E50914] text-white text-xs font-bold rounded-md transition-colors"
                  >
                    Apply
                  </button>
                </form>

                <div className="space-y-2.5 text-sm border-t border-neutral-300 pt-4">
                  <div className="flex justify-between">
                    <span className="text-[#777777]">Subtotal</span>
                    <span className="font-semibold text-[#0B0B0B]">
                      ₹{cartSubtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#777777]">Shipping</span>
                    <span className="font-semibold text-[#0B0B0B]">
                      {shippingFee === 0 ? (
                        <span className="text-emerald-600">FREE</span>
                      ) : (
                        `₹${shippingFee}`
                      )}
                    </span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-[#E50914]">
                      <span>Promo (BROZZO10)</span>
                      <span>-₹{promoDiscount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-[#0B0B0B] pt-3 border-t border-neutral-300">
                    <span>Total</span>
                    <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {cartSubtotal < 1999 && (
                  <p className="text-xs text-[#777777]">
                    Add ₹{(1999 - cartSubtotal).toLocaleString('en-IN')} more for{' '}
                    <span className="font-semibold text-[#E50914]">Free Shipping</span>!
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleDemoCheckout}
                  className="w-full py-3.5 bg-[#E50914] hover:bg-[#C40812] text-white text-sm font-bold rounded-lg transition-colors shadow-lg shadow-[#E50914]/20"
                >
                  Place Demo Order
                </button>
                <p className="text-[11px] text-center text-[#777777]">
                  V1.0 Demo Storefront — no real payment is charged.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
