"use client";
import Link from "next/link";
import Navbar from "../../components/Navbar";

const products = [
  { id: 1, name: "Online Management", price: 20, img: "/pictures/1a1.png" },
  { id: 2, name: "Rank Optimization", price: 20, img: "/pictures/alaram-2.png" },
  { id: 3, name: "Fast Process", price: 20, img: "/pictures/fane.png" },
  { id: 4, name: "Box Security", price: 20, img: "/pictures/box-2.png" },

  { id: 5, name: "Data Security", price: 25, img: "/pictures/1a1.png" },
  { id: 6, name: "Speed Booster", price: 18, img: "/pictures/alaram-2.png" },
  { id: 7, name: "Smart AI", price: 30, img: "/pictures/fane.png" },
  { id: 8, name: "Cloud Backup", price: 22, img: "/pictures/box-2.png" },

  { id: 9, name: "Web Hosting", price: 15, img: "/pictures/1a1.png" },
  { id: 10, name: "SEO Tools", price: 40, img: "/pictures/alaram-2.png" },
  { id: 11, name: "Analytics", price: 28, img: "/pictures/fane.png" },
  { id: 12, name: "Firewall", price: 35, img: "/pictures/box-2.png" },

  { id: 13, name: "App Builder", price: 50, img: "/pictures/1a1.png" },
  { id: 14, name: "Email Service", price: 12, img: "/pictures/alaram-2.png" },
  { id: 15, name: "VPN", price: 45, img: "/pictures/fane.png" },
  { id: 16, name: "File Storage", price: 60, img: "/pictures/box-2.png" },
];

export default function ProductsPage() {
  return (
    <>
      <Navbar />
  <div className=" container mx-auto justify-center items-center p-5 pt-15  grid grid-cols-1 md:grid-cols-3 gap-8 ">
        <div className="flex justify-center items-center space-x-5">
          <img src="/pictures/Mask group (7).png" alt="" className="w-14 h-14 object-contain" />
          <div>
            <h1 className="text-xl font-semibold font-inter">Online Management</h1>
            <p className="text-sm  leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
        </div>
        <div className="flex justify-center items-center space-x-5">
          <img src="/pictures/Mask group (8).png" alt="" className="w-14 h-14 object-contain" />
          <div>
            <h1 className="text-xl font-semibold font-inter">Rank Optimization</h1>
            <p className="text-sm  leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
        </div>
        <div className="flex justify-center items-center space-x-5">
          <img src="/pictures/Mask group (9).png" alt="" className="w-14 h-14 object-contain" />
          <div>
            <h1 className="text-xl font-semibold font-inter">Fast Process</h1>
            <p className="text-sm  leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
        </div>
      </div>
      <div className="container mx-auto p-4 grid grid-cols-1 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="shadow-xl border-2 p-4 border-gray-300 rounded-md bg-white"
          >
            <div className="flex justify-center">
              <img
                src={product.img}
                alt={product.name}
                className="w-32 h-32 object-contain"
              />
            </div>
            <div className="py-2 text-center">
              <h1 className="font-semibold uppercase text-xl">{product.name}</h1>
              <h1 className="text-[#AC8F4D] text-xl pb-2">$ {product.price}</h1>
              <Link
                href={`/products/${product.id}`}
                className="capitalize px-8 py-2 bg-[#131848] text-white hover:bg-[#AC8F4D] inline-block"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      <section className="container mx-auto p-2">
        <div className="text-center py-6">
          <h1 className="text-[#AC8F4D] uppercase text-xl font-semibold font-inter">
            Our Testimonial
          </h1>
          <h1 className="text-[#131848] text-3xl font-bold uppercase font-Kanit">
            What Our Customers Says
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 justify-center items-center pt-5 gap-6">
          <div className="bg-white p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img src="/pictures/div.png" alt="profile" className="w-20 h-20 rounded-full" />
                <div className="text-start">
                  <h2 className="font-semibold text-lg text-[#131848]">Susan Barkley</h2>
                  <p className="text-sm ">Happy Client</p>
                </div>
              </div>
              <img src="/pictures/column.png" alt="quote" className="w-8 h-8" />
            </div>
            <p className="text-sm font-inter leading-relaxed">
              Lorem Ipsum has been the industry's standard dummy text ever since the
              1500s...
            </p>
          </div>

          <div className="bg-white shadow-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img src="/pictures/div2.png" alt="profile" className="w-20 h-20 rounded-full" />
                <div className="text-start">
                  <h2 className="font-semibold text-lg text-[#131848]">Michael James</h2>
                  <p className="text-sm ">Regular Customer</p>
                </div>
              </div>
              <img src="/pictures/column.png" alt="quote" className="w-8 h-8" />
            </div>
            <p className="text-sm font-inter leading-relaxed">
              Lorem Ipsum has been the industry's standard dummy text...
            </p>
          </div>

          <div className="bg-white p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img src="/pictures/div.png" alt="profile" className="w-16 h-16 rounded-full" />
                <div className="text-start">
                  <h2 className="font-semibold text-lg text-[#131848]">Sarah Lee</h2>
                  <p className="text-sm ">Happy Client</p>
                </div>
              </div>
              <img src="/pictures/column.png" alt="quote" className="w-8 h-8" />
            </div>
            <p className="text-sm font-inter leading-relaxed">
              Lorem Ipsum has been the industry's standard dummy text...
            </p>
          </div>
        </div>
      </section>

      <section className="flex bg-cover justify-center items-center p-5 pt-20">
        <img src="/pictures/image 9.png" alt="" className=" w-full max-w-3xl" />
      </section>

      <footer className="container mx-auto p-5 pt-20">
        <hr className="mb-4" />
        <div className="flex flex-col md:flex-row justify-between items-center">
          <h1 className="text-[#131848]">
            Copyright © 2025 RoamSecure Technologies. All Rights Reserved.
          </h1>
          <div>
            <img src="/pictures/Group 2114.png" alt="Payments" />
          </div>
        </div>
      </footer>
    </>
  );
}
