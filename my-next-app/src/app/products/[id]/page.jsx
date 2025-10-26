"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

const products = [
  { id: 1, name: "Product Name", price: 20, img: "/pictures/1a1.png", desc: "" },
  { id: 2, name: "Rank Optimization", price: 20, img: "/pictures/alaram-2.png", desc: "" },
  { id: 3, name: "Fast Process", price: 20, img: "/pictures/fane.png", desc: "" },
  { id: 4, name: "Box Security", price: 20, img: "/pictures/box-2.png", desc: "" },
];

export default function ProductDetails() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <h1 className="text-center mt-10 text-red-500">Product not found</h1>;
  }

  return (
    <div className="  container mx-auto p-5">
      <div className="mb-6">
        <button
          onClick={() => router.back()}
          className="px-5 py-2 bg-[#AC8F4D] text-white rounded hover:bg-green-600 transition"
        >
          ← Back
        </button>
      </div>
      <section className="flex flex-col md:flex-row justify-center items-center gap-6">
        <div className="w-full h-full md:w-1/2">
          <Image
            src={product.img}
            alt={product.name}
            width={500}
            height={400}
            className="w-full h-auto object-cover rounded-lg shadow"
          />
        </div>

        <div className="w-full md:w-1/2 space-y-2">
          <h1 className="text-4xl uppercase font-bold text-[#131848] font-Kanit">
            {product.name}
          </h1>
          <h1 className="text-4xl uppercase font-semibold text-[#AC8F4D] font-inter">
            ${product.price.toFixed(2)}
          </h1>

          <p className="font-inter text-[14px] leading-relaxed">{product.desc}</p>
          <p >Lorem Ipsum is simply dummy text of the printing and
            typesetting industry.
            Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
            into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
            release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
            software like Aldus PageMaker including versions of Lorem Ipsum.</p>

          <div className="space-y-2 space-x-4">
            <div className="inline-flex items-center border border-[#AC8F4D] bg-[#AC8F4D] overflow-hidden ">
              <button
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="px-4 py-2 text-white hover:bg-[#8c713b] transition"
              >
                -
              </button>
              <span className="px-4 py-2 border-x border-white text-white font-semibold">
                {quantity.toString().padStart(2, "0")}
              </span>
              <button
                onClick={() => setQuantity((prev) => prev + 1)}
                className="px-4 py-2 text-white hover:bg-[#8c713b] transition"
              >
                +
              </button>
            </div>

            <button
              onClick={() => addToCart({ ...product, quantity })}
              className="bg-[#131848] text-white text-md capitalize px-10 py-2 font-inter  shadow hover:bg-[#AC8F4D] transition"
            >
              Add {quantity} to Cart
            </button>
          </div>

          <div className="space-y-2 pt-3">
            <h1 className="text-4xl uppercase font-bold text-[#131848]">
              Product Details
            </h1>
            <p className="font-inter text-[14px] leading-relaxed ">
              {product.desc}      <p >Lorem Ipsum is simply dummy text of the printing and
                typesetting industry.
                Lorem Ipsum has been the
                industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
                scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
                into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
                release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
                software like Aldus PageMaker including versions of Lorem Ipsum.</p>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
