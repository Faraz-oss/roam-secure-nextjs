import Image from "next/image";

import Navbar from "../../components/Navbar";

export default function ServicesPage() {
    return (
        <>
        <Navbar/>
        <main>
            <section className=" relative ">

                <div className="absolute inset-0 bg-[#131848CC]">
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
                            <img src="/pictures/pic-3.png" alt="" className="w-full h-full"/>
                        </div>
                        <div className=" w-full md:w-1/2 space-y-2 ">
                            <h1 className="uppercase text-3xl font-bold pt-2 text-[#131848] font-Kanit">Motor Home Vans</h1>
                            <p className=" text-[14px] pt-4  font-inter">Lorem Ipsum is simply dummy text of the printing and typesetting
                                industry. Lorem Ipsum has been the
                                industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
                                scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
                                into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
                                release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
                                software like Aldus PageMaker including versions.
                            </p>
                            <p className=" text-[14px] pt-2  font-inter">Lorem Ipsum is simply dummy text of the printing and typesetting
                                industry. Lorem Ipsum has been the
                                industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
                                scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
                                into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
                                release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
                                software like Aldus PageMaker including versions.
                            </p>

                            <div>
                                <button className="capitalize px-10 py-2 text-white bg-[#AC8F4D] mt-5 font-inter">shop now</button>
                            </div>
                        </div>

                    </section>

                    <section className="container flex flex-col md:flex-row justify-center items-center mx-auto p-5 gap-6 ">

                        <div className=" w-full md:w-1/2 space-y-2">
                            <h1 className="uppercase text-3xl font-bold pt-2 text-[#131848] font-Kanit">Trailer</h1>
                            <p className=" text-[14px] pt-4  font-inter">Lorem Ipsum is simply dummy text of the printing and typesetting
                                industry. Lorem Ipsum has been the
                                industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
                                scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
                                into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
                                release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
                                software like Aldus PageMaker including versions.
                            </p>
                            <p className=" text-[14px] pt-2  font-inter">Lorem Ipsum is simply dummy text of the printing and typesetting
                                industry. Lorem Ipsum has been the
                                industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
                                scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
                                into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
                                release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
                                software like Aldus PageMaker including versions.
                            </p>

                            <div>
                                <button className="capitalize px-10 py-2 text-white bg-[#AC8F4D] mt-5 font-inter">shop now</button>
                            </div>
                        </div>
                        <div className=" w-full md:w-1/2  ">
                            <img src="/pictures/picture-2.png" alt="" className="w-2xl"/>
                        </div>

                    </section>

                    <section className="container flex flex-col md:flex-row justify-center items-center mx-auto p-5 gap-6 ">
                        <div className=" w-full md:w-1/2  ">
                            <img src="/pictures/picture-3.png" alt="" className="w-2xl"/>
                        </div>
                        <div className=" w-full md:w-1/2 space-y-2">
                            <h1 className="uppercase text-3xl font-bold pt-2 text-[#131848] font-Kanit">Marine</h1>
                            <p className=" text-[14px] pt-4  font-inter">Lorem Ipsum is simply dummy text of the printing and typesetting
                                industry. Lorem Ipsum has been the
                                industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
                                scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
                                into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
                                release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
                                software like Aldus PageMaker including versions.
                            </p>
                            <p className=" text-[14px] pt-2  font-inter">Lorem Ipsum is simply dummy text of the printing and typesetting
                                industry. Lorem Ipsum has been the
                                industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
                                scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
                                into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
                                release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
                                software like Aldus PageMaker including versions.
                            </p>

                            <div>
                                <button className="capitalize px-10 py-2 text-white bg-[#AC8F4D] mt-5 font-inter">shop now</button>
                            </div>
                        </div>

                    </section>
                    <section className="container  mx-auto p-2">
                        <div className="text-center py-6">
                            <h1 className="text-[#AC8F4D] uppercase text-xl font-semibold font-inter">Our Testimonial</h1>
                            <h1 className="text-[#131848] text-3xl font-bold uppercase font-Kanit">What Our Customers Says</h1>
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
                    <section className="flex bg-cover justify-center items-center p-5 pt-20">
                        <img src="/pictures/image 9.png" alt="" className=" w-full max-w-3xl" />
                    </section>
                    <div className=" flex flex-col md:flex-row  text-white pt-20  justify-center items-center">
                        <div className="md:w-1/2 w-full bg-amber-800">
                            <img src="/picture/image 8.png" alt="" />
                        </div>
                        <div className="md:w-1/2 w-full bg-[#131848] md:p-10 p-5">
                            <div>
                                <h1 className="text-[#AC8F4D] head-font uppercase font-inter font-semibold">contact us</h1>
                                <h1 className="text-2xl uppercase font-semibold font-Kanit ">get in touch</h1>
                                <p className="pt-5  text-sm font-inter">Lorem Ipsum has been the industry's standard dummy text ever since
                                    the 1500s, when an
                                    unknown printer
                                    took a galley of type and scrambled.</p>
                            </div>
                            <form className=" py-4 text-black  rounded  space-y-4">
                                <div className="flex gap-4">
                                    <input type="text" placeholder="First Name" className="w-full  px-4 py-4   bg-white" />
                                    <input type="email" placeholder="Phone Number" className="w-full  px-4 py-4   bg-white" />
                                </div>
                                <input type="text" placeholder="Email Address" className="w-full  px-4 py-4   bg-white" />
                                <textarea placeholder="Message" rows="5" className="w-full px-4 py-3   bg-white"></textarea>
                                <button type="submit"
                                    className=" px-5  text-sm flex cursor-pointer bg-[#AC8F4D]  font-inter text-white font-medium py-3 transition duration-300">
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
                </div>
            </section>
        </main>
       </>
    );
}
