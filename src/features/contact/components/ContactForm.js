"use client";

import { useState } from "react";
import PhoneInput from "./PhoneInput";
import Image from "next/image";
import contactIcon from "../../../assets/contactHeadingIcon.png";
import { Button } from "@/app/shared/components";


export default function ContactForm() {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className=" px-6 md:px-12 lg:px-20 border-b border-[#262626] bg-[#141414]">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left */}
        <div className="flex flex-col justify-center items-start gap-5 w-full lg:w-[40%] border-b lg:border-b-0 lg:border-r border-[#262626] pr-0 lg:pr-10 py-10">
          <Image src={contactIcon} alt="contactIcon"  width={60} height={60}/>
          <h2 className="text-white text-2xl md:text-4xl font-bold leading-tight">Get in Touch with AI Podcasts</h2>
        </div>

        {/* Right */}
        <div className="w-full lg:w-[60%] space-y-4 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="mt-4">
              <label className="text-white text-sm font-medium block">First Name</label>
              <input
                type="text"
                placeholder="Enter First Name"
                className="bg-[#141414] mt-4 border border-[#262626] text-white placeholder-gray-500 rounded-md px-4 py-2.5 w-full focus:ring-2  focus:ring-[#262626] text-sm"
              />
            </div>

            <div className="mt-4">
              <label className="text-white text-md font-medium block">Last Name</label>

              <input
                type="text"
                placeholder="Enter Last Name"
                className="bg-[#141414] mt-4 border border-[#262626] text-white placeholder-gray-500 rounded-md px-4 py-2.5 w-full focus:outline-none focus:ring-2 focus:ring-[#f5c518] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="mt-4">
              <label className="text-white text-md font-medium block">Email</label>

              <input
                type="email"
                placeholder="Enter your Email"
                className="bg-[#141414] mt-4 border border-[#262626] text-white placeholder-gray-500 rounded-md px-4 py-2.5 w-full focus:outline-none focus:ring-2 focus:ring-[#f5c518] text-sm"
              />
            </div>

            <PhoneInput />
          </div>

          <div className="mt-4">
            <label className="text-white text-md font-medium block">Message</label>

            <textarea
              rows={5}
              placeholder="Enter your Message"
              className="bg-[#141414] mt-4 border border-[#262626] text-white placeholder-gray-500 rounded-md px-4 py-2.5 w-full focus:outline-none focus:ring-2 focus:ring-[#262626] text-sm resize-none"
            />
          </div>

          <div className="pt-4">
            <button className="w-full md:w-fit px-6 py-2 rounded-md bg-[#ffffff] text-white hover:border-[#ffd119]/40 hover:bg-[#ffd119]/5 transition-all  text-md border border-[#262626]">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};