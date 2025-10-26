"use client";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation"; 

export default function CartPage() {
  const { cart, removeFromCart } = useCart();
  const router = useRouter(); // 

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto p-6">
      <button
        onClick={() => router.back()}
        className="mb-6 px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold mb-6">Your Shopping Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty </p>
      ) : (
        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border p-4 rounded-md shadow"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-16 h-16 object-contain"
                />
                <div>
                  <h2 className="font-semibold">{item.name}</h2>
                  <p className="text-gray-600">
                    ${item.price} × {item.quantity}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <p className="font-bold text-lg">
                  ${item.price * item.quantity}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          <div className="border-t pt-6 text-right">
            <h2 className="text-xl font-bold">
              Total: <span className="text-[#AC8F4D]">${total}</span>
            </h2>
            <button className="mt-4 px-6 py-3 bg-[#131848] text-white rounded hover:bg-[#AC8F4D] transition">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
