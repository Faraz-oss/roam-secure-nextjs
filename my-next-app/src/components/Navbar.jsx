"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const { cart } = useCart();
  let headingText =
    (path === "/about" && "About Us") ||
    (path === "/contact" && "Contact Us") ||
    (path === "/products" && "Our Products") ||
    (path === "/services" && "Our Services") ||
    "";

  return (
    <section className="relative min-h-[450px] bgcolor flex flex-col justify-between bg-center">
      {path === "/about" && (
        <Image src="/pictures/aboutUS.png" alt="About" fill priority className="object-cover " />
      )}
      {path === "/contact" && (
        <Image src="/pictures/contact-pic.png" alt="Contact" fill priority className="object-cover" />
      )}
      {path === "/products" && (
        <Image src="/pictures/services-2-pic.png" alt="Products" fill priority className="object-cover" />
      )}
      {path === "/services" && (
        <Image src="/pictures/services.png" alt="Services" fill priority className="object-cover" />
      )}

      {path !== "/" && <div className="absolute inset-0 bgcolor bg-opacity-50"></div>}

      <div className={`relative z-20 ${path === "/" ? "bg-[#131848]" : ""}`}>
        <div className="container mx-auto flex justify-between items-center p-6">
          <div>
            <Image
              src="/pictures/logoo.png"
              alt="Logo"
              width={120}
              height={60}
              className="w-28 h-auto"
            />
          </div>

          <nav className="hidden md:flex items-center space-x-10">
            <ul className="flex space-x-7 text-white uppercase text-sm font-medium">
              <li>
                <Link href="/" className="hover:text-[#AC8F4D] hover:underline underline-offset-4">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#AC8F4D] hover:underline underline-offset-4">
                  About Us
                </Link>
              </li>
              <li>
                <div
                  onClick={() => router.push("/services")}
                  className="hover:text-[#AC8F4D] hover:underline underline-offset-4 cursor-pointer"
                >
                  Services
                </div>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#AC8F4D] hover:underline underline-offset-4">
                  Our Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#AC8F4D] hover:underline underline-offset-4">
                  Contact Us
                </Link>
              </li>
            </ul>

            <div className="flex items-center space-x-5 pl-10">
              <div className="relative">
                <Link href="/cart">
                  <Image src="/pictures/bag.png" alt="Bag Icon" width={24} height={24} />

                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                      {cart.reduce((sum, item) => sum + item.quantity, 0)}
                    </span>
                  )}
                </Link>
              </div>

              <Image src="/pictures/search.png" alt="Search Icon" width={20} height={20} />
            </div>
          </nav>

          <div className="flex space-x-3">
            <Link
              href="/login"
              className="bg-white text-black px-8 py-2 uppercase text-xs font-semibold cursor-pointer hover:bg-[#AC8F4D] hover:text-white transition"
            >
              Login
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex-grow flex items-center justify-center">
        <div className="text-center text-white">
          {path !== "/" && headingText && (
            <h1 className="text-6xl font-bold mb-6">{headingText}</h1>
          )}
          {path === "/about" && (
            <Link
              href="/contact"
              className="px-6 py-3 bg-white text-black font-bold shadow-lg hover:bg-[#8c733b] hover:text-white uppercase transition"
            >
              shop now
            </Link>
          )}
        </div>
      </div>

      {path === "/" && (
        <div className="relative z-10 bg-[#131848] flex flex-col md:flex-row justify-center px-15 gap-7 py-10 text-white">
          <div className="md:w-1/2 w-full pt-5 space-y-5">
            <h1 className="bg-[#AC8F4D] uppercase par-font inline-block px-4 py-2">
              welcome to our Roam Secure Technologies
            </h1>
            <h1 className="text-3xl md:text-6xl font-semibold head-font uppercase">
              Where Safety Meets Security
            </h1>
            <p className="par-font">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
            </p>
            <div className="flex gap-5">
              <button className="bg-white text-black px-5 py-2 border-2 border-white par-font uppercase">
                explore more
              </button>
              <button className="uppercase border-2 px-5 py-2 par-font border-white text-white hover:bg-white hover:text-black transition">
                shop now
              </button>
            </div>
          </div>
          <div className="md:w-1/2 w-full flex justify-center items-center py-5 px-5 bg-white rounded-l-4xl">
            <img src="/pictures/design.png" alt="Security design" className="object-center" />
          </div>
        </div>
      )}
    </section>
  );
}
