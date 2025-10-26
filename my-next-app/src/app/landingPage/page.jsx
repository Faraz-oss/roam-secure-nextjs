"use client";
import Navbar from "../../components/Navbar";
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
const containerStyle = {
  width: '100%',
  height: '100%',
  minHeight: '400px',
};

const center = {
  lat: 31.5204,
  lng: 74.3587,
};
export default function LandingPage() {
  return (
    <>
      <div>
        <Navbar />
      </div>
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
      <section className="container flex flex-col md:flex-row justify-center items-center mx-auto p-5 gap-6 ">
        <div className=" w-full md:w-1/2  ">
          <img src="/pictures/pic-1.png" alt="" className="w-2xl " />
        </div>
        <div className=" w-full  md:w-1/2 space-y-4 ">
          <h2 className="text-[#AC8F4D] uppercase text-xl font-semibold font-inter ">about us</h2>
          <h1 className="uppercase text-3xl font-bold text-[#131848] font-Kanit">Introduction of Roam Secure Technologies
          </h1>
          <p className=" text-[14px]  font-inter">Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
            into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
            release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
            software like Aldus PageMaker including versions.
          </p>
          <p className="text-[14px]  font-inter">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
            into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
            release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
            software like Aldus PageMaker including versions of Lorem Ipsum.
          </p>
        </div>
      </section>
      <div className=" bg-[#131848] py-13 px-10 ">
        <div className="rounded-full border-6   bg-white  border-[#AC8F4D]">
          <div className="">
            <ul className="flex items-center justify-evenly">
              <li><img src="/pictures/circle1.png" alt="" /></li>
              <li><img src="/pictures/circle2.png" alt="" /></li>
              <li><img src="/pictures/circle3.png" alt="" /></li>
              <li><img src="/pictures/circle4.png" alt="" /></li>
              <li><img src="/pictures/circle5.png" alt="" /></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-10 ">
        <div className="text-center pb-10">
          <h1 className="text-[#AC8F4D] font-semibold par-font text-xl">OUR SERVICES</h1>
          <h1 className="text-[#131848] text-4xl font-bold head-font">SAFE AND SOUND SOLUTIONS</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 justify-center items-center gap-3 px-10 ">
          <div className="border  border-gray-50 shadow ">
            <img src="/pictures/card1.png" alt="" />
            <div className="p-5 py-7 bg-[#F5F5F5]   hover:bg-[#131848] hover:text-white">
              <h1 className="text-[#AC8F4D] head-font font-semibold text-2xl">TRAILER</h1>
              <p className="pt-3 text-start par-font text-base">Lorem Ipsum is simply dummy text of the printing and
                typesetting
                industry. Lorem Ipsum has been
                the
                industry's standard dummy text ever since
                the 1500s,</p>
            </div>
          </div>
          <div className="border  border-gray-50 shadow ">
            <img src="/pictures/card2.png" alt="" />
            <div className="p-5 py-7 bg-[#F5F5F5]   hover:bg-[#131848] hover:text-white">
              <h1 className="text-[#AC8F4D] head-font font-semibold text-2xl">TRAILER</h1>
              <p className="pt-3 text-start par-font text-base">Lorem Ipsum is simply dummy text of the printing and
                typesetting
                industry. Lorem Ipsum has been
                the
                industry's standard dummy text ever since
                the 1500s,</p>
            </div>
          </div>
          <div className=" hover:text-white hover:bg-[#131848]">
            <img src="/pictures/card3.png" alt="" />
            <div className="p-5 py-7 bg-[#F5F5F5] hover:bg-[#131848]  ">
              <h1 className="text-[#AC8F4D] head-font font-semibold text-2xl">TRAILER</h1>
              <p className="pt-3 text-start par-font text-base">Lorem Ipsum is simply dummy text of the printing and
                typesetting
                industry. Lorem Ipsum has been
                the
                industry's standard dummy text ever since
                the 1500s,</p>
            </div>
          </div>
        </div>
        <div className="flex justify-center py-10">
          <button className="px-10 py-3 bg-[#131848] text-white cursor-pointer">VIEW MORE</button>
        </div>
      </div>
      <div className="bg-[#0e1147]  py-10 flex flex-col md:flex-row justify-between px-10 items-center text-white">
        <div className="text-center">
          <div className="[text-shadow:_0_3px_3px_rgb(99_102_241_/_0.8)] text-[70px]  font-extrabold">589</div>
          <p className=" font-semibold par-font">Active Clients</p>
        </div>
        <div className="text-center">
          <div className="[text-shadow:_0_3px_3px_rgb(99_102_241_/_0.8)] text-[70px] font-extrabold">719</div>
          <p className=" font-semibold par-font">Project Done</p>
        </div>
        <div className="text-center">
          <div className="[text-shadow:_0_3px_3px_rgb(99_102_241_/_0.8)]  text-[70px]  font-extrabold">119</div>
          <p className=" font-semibold par-font uppercase">team advisors</p>
        </div>
        <div className="text-center">
          <div className="[text-shadow:_0_3px_3px_rgb(99_102_241_/_0.8)]  text-[70px]  font-extrabold">25</div>
          <p className=" font-semibold par-font">Years Experience</p>
        </div>
      </div>
      <div className="bg-white">
        <div className="flex justify-center text-center py-10">
          <div className="">
            <h1 className="uppercase text-[#AC8F4D] par-font text-xl font-bold">our Services</h1>
            <h1 className="uppercase text-[#131848] text-4xl head-font font-semibold">choose your package</h1>
          </div>
        </div>
        <div className="flex flex-col md:flex-row py-5 gap-5 justify-between pt-5 px-5">
          <div className="shadow-xl border-2 p-4  border-gray-300 rounded-2xl">
            <img src="/pictures/1a1.png" alt="" className="w-xs" />
            <div className="text-center py-2">
              <h1 className="par-font uppercase font-bold text-xl">product name</h1>
              <h1 className="text-[#AC8F4D] text-xl pb-2">$ 20.00</h1>
              <button className=" capitalize px-5 py-2 bg-[#131848] text-white">add to cart</button>
            </div>
          </div>
          <div className="shadow-xl border-2 p-4  border-gray-300 rounded-2xl">
            <img src="/pictures/1a2.png" alt="" className="w-xs" />
            <div className="text-center py-2">
              <h1 className="par-font uppercase font-bold text-xl">product name</h1>
              <h1 className="text-[#AC8F4D] text-xl pb-2">$ 20.00</h1>
              <button className=" capitalize px-5 py-2 bg-[#131848] text-white">add to cart</button>
            </div>
          </div>
          <div className="shadow-xl border-2 p-4  border-gray-300 rounded-2xl">
            <img src="/pictures/1a3.png" alt="" className="w-xs" />
            <div className="text-center py-2">
              <h1 className="par-font uppercase font-bold text-xl">product name</h1>
              <h1 className="text-[#AC8F4D] text-xl pb-2">$ 20.00</h1>
              <button className=" capitalize px-5 py-2 bg-[#131848] text-white">add to cart</button>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#F5F5F5]">
        <div className="flex justify-center text-center py-10">
          <div className="">
            <h1 className="uppercase text-[#AC8F4D] par-font text-xl font-bold">our packages</h1>
            <h1 className="uppercase text-[#131848] text-4xl head-font font-semibold">choose your package</h1>
          </div>
        </div>
        <div className="flex flex-col md:flex-row px-5 gap-5 justify-between pb-10">
          <div className="border text-center bg-[#131848] text-white rounded-lg overflow-hidden shadow-lg">
            <div className="pb-16 pt-6">
              <h1 className="par-font font-extrabold text-3xl">Silver</h1>
              <h1 className="par-font text-xl">3 Months Package</h1>
            </div>

            <div className="relative flex justify-center">
              <div className="absolute -top w-24 h-24 flex items-center justify-center rounded-full bg-[#AC8F4D] border-4 border-white shadow-lg">
                <span className="text-white text-xl font-bold">$200</span>
              </div>
            </div>

            <div className="space-y-5 bg-white text-black p-10 shadow-inner mt-16">
              {Array(7).fill(0).map((_, i) => (
                <div key={i} className="flex items-start gap-3">
                  <img src="/pictures/tick.png" alt="tick" className="w-5 h-5 mt-1" />
                  <p className="par-font">Lorem Ipsum is simply dummy text</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border text-center bg-[#131848] text-white rounded-lg overflow-hidden shadow-lg">
            <div className="pb-16 pt-6">
              <h1 className="par-font font-extrabold text-3xl">Silver</h1>
              <h1 className="par-font text-xl">3 Months Package</h1>
            </div>

            <div className="relative flex justify-center">
              <div className="absolute -top w-24 h-24 flex items-center justify-center rounded-full bg-[#AC8F4D] border-4 border-white shadow-lg">
                <span className="text-white text-xl font-bold">$200</span>
              </div>
            </div>

            <div className="space-y-5 bg-white text-black p-10 shadow-inner mt-16">
              {Array(7).fill(0).map((_, i) => (
                <div key={i} className="flex items-start gap-3">
                  <img src="/pictures/tick.png" alt="tick" className="w-5 h-5 mt-1" />
                  <p className="par-font">Lorem Ipsum is simply dummy text</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border text-center bg-[#131848] text-white rounded-lg overflow-hidden shadow-lg">
            <div className="pb-16 pt-6">
              <h1 className="par-font font-extrabold text-3xl">Silver</h1>
              <h1 className="par-font text-xl">3 Months Package</h1>
            </div>

            <div className="relative flex justify-center">
              <div className="absolute -top w-24 h-24 flex items-center justify-center rounded-full bg-[#AC8F4D] border-4 border-white shadow-lg">
                <span className="text-white text-xl font-bold">$200</span>
              </div>
            </div>

            <div className="space-y-5 bg-white text-black p-10 shadow-inner mt-16">
              {Array(7).fill(0).map((_, i) => (
                <div key={i} className="flex items-start gap-3">
                  <img src="/pictures/tick.png" alt="tick" className="w-5 h-5 mt-1" />
                  <p className="par-font">Lorem Ipsum is simply dummy text</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      <section className="container  mx-auto p-2">
        <div className="text-center py-6">
          <h1 className="text-[#AC8F4D] uppercase text-xl font-semibold font-inter">Our Testimonial</h1>
          <h1 className="text-[#131848] text-3xl font-bold uppercase    font-Kanit">What Our Customers Says</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 justify-center items-center pt-5 gap-6">
          <div className="bg-white  p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img src="/pictures/div.png" alt="profile" className="w-16 h-16 rounded-full" />
                <div className="text-start">
                  <h2 className="font-semibold text-lg text-[#131848]">Susan Barkley</h2>
                  <p className="text-sm ">Happy Client</p>
                </div>
              </div>
              <img src="/pictures/column.png" alt="quote" className="w-8 h-8" />
            </div>
            <p className="text-sm font-inter leading-relaxed">
              Lorem Ipsum has been the industry's standard dummy text ever since the
              1500s, when an unknown printer took a galley of type and scrambled it to
              make a type specimen book. It has survived not only five centuries.
            </p>
          </div>
          <div className="bg-white shadow-2xl  p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img src="/pictures/div2.png" alt="profile" className="w-16 h-16 rounded-full" />
                <div className="text-start">
                  <h2 className="font-semibold text-lg text-[#131848]">Michael James</h2>
                  <p className="text-sm ">Regular Customer</p>
                </div>
              </div>
              <img src="/pictures/column.png" alt="quote" className="w-8 h-8" />
            </div>
            <p className="text-sm font-inter leading-relaxed">
              Lorem Ipsum has been the industry's standard dummy text ever since the
              1500s, when an unknown printer took a galley of type and scrambled it to
              make a type specimen book. It has survived not only five centuries.
            </p>
          </div>

          <div className="bg-white p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img src="/pictures/div.png" alt="profile" className="w-16 h-16 rounded-full" />
                <div className="text-start">
                  <h2 className="font-semibold text-lg text-[#131848]">Michael James</h2>
                  <p className="text-sm ">Regular Customer</p>
                </div>
              </div>
              <img src="/pictures/column.png" alt="quote" className="w-8 h-8" />
            </div>
            <p className="text-sm font-inter leading-relaxed">
              Lorem Ipsum has been the industry's standard dummy text ever since the
              1500s, when an unknown printer took a galley of type and scrambled it to
              make a type specimen book. It has survived not only five centuries.
            </p>
          </div>
        </div>
      </section>
      <div className="flex justify-center pt-10 items-center ">
        <div className="w-4xl">
          <img src="/pictures/image 8.png" alt="" />
        </div>
      </div>
      <div className="flex flex-col md:flex-row text-white justify-center">
      <div className="md:w-1/2 w-full">
        <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={13}
          >
            <Marker position={center} />
          </GoogleMap>
        </LoadScript>
      </div>

      <div className="md:w-1/2 w-full bg-[#131848] p-10">
        <div>
          <h1 className="text-[#AC8F4D] head-font uppercase ">contact us</h1>
          <h1 className="text-2xl uppercase head-font">get in touch</h1>
          <p className="pt-5">
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
            when an unknown printer took a galley of type and scrambled.
          </p>
        </div>
        <form className="py-4 text-black rounded space-y-4">
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="First Name"
              className="w-full px-4 py-3 bg-white"
            />
            <input
              type="email"
              placeholder="Phone Number"
              className="w-full px-4 py-3 bg-white"
            />
          </div>
          <input
            type="text"
            placeholder="Email Address"
            className="w-full px-4 py-3 bg-white"
          />
          <textarea
            placeholder="Message"
            rows="5"
            className="w-full px-4 py-3 bg-white"
          ></textarea>
          <button
            type="submit"
            className="px-5 flex cursor-pointer bg-[#AC8F4D] text-white font-semibold py-3 transition duration-300"
          >
            SUBMIT NOW
          </button>
        </form>
      </div>
    </div>
      <div className="container mx-auto p-5 w-full flex flex-col md:flex-row pt-20 gap-5 justify-between ">
        <div className=" w-full md:w-1/2">
          <img src="/pictures/Group 3676472 (1).png" alt="Logo" className="w-32 h-auto" />
          <p className=" pt-4  ">
            Lorem Ipsum has been the industry's standard dummy text ever since the
            1500s, when an unknown printer took a galley of type and scrambled it to
            make a type specimen book. It has survived not only five.
          </p>
          <div className="flex gap-3 pt-5">
            <div className="bg-[#131848] rounded-full p-2">
              <img src="/pictures/.png" alt="Facebook" className="w-5 h-5" />
            </div>
            <div className="bg-[#AC8F4D] rounded-full p-2">
              <img src="/pictures/.png" alt="Twitter" className="w-5 h-5" />
            </div>
            <div className="bg-[#131848] rounded-full p-2">
              <img src="/pictures/ (2).png" alt="Instagram" className="w-5 h-5" />
            </div>
            <div className="bg-[#131848] rounded-full p-2">
              <img src="/pictures/ (1).png" alt="LinkedIn" className="w-5 h-5" />
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row  justify-between gap-10 md:pt-20">
          <ul>
            <li className="text-2xl mb-4 uppercase font-bold text-[#131848] font-Kanit">Quick Links</li>
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Products</li>
          </ul>
          <ul>
            <li className="text-2xl mb-4 uppercase font-semibold text-[#131848] font-Kanit">Useful Links</li>
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Products</li>
          </ul>
          <div>
            <h3 className="text-2xl uppercase font-semibold text-[#131848] font-Kanit">Contact Info</h3>
            <div className="flex flex-col gap-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="bg-[#AC8F4D] p-3 rounded-full">
                  <img src="/pictures/Vector (10).png" alt="Email" className="w-5 h-5" />
                </div>
                <p>everett@grayhart.org</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#AC8F4D] p-3 rounded-full">
                  <img src="/pictures/Group 72 (1).png" alt="Phone" className="w-5 h-5" />
                </div>
                <p>+123 456 789</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#AC8F4D] p-3 rounded-full">
                  <img src="/pictures/Vector (11).png" alt="Location" className="w-5 h-5" />
                </div>
                <p>New York, USA</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <hr />
      </div>
      <div className="container flex flex-col md:flex-row justify-between items-center mx-auto p-5">
        <h1 className="text-[#131848]">Copyright © 2025 RoamSecure Technologies. All Rights Reserved.</h1>
        <div>
          <img src="/pictures/Group 2114.png" alt="" />

        </div>
      </div>
    </>
  );
}
