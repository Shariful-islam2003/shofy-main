// components/TopHeader.tsx

import Image from "next/image";
import Container from "../Container";
import { TbChevronDown } from "react-icons/tb";
import { IoChevronDownSharp } from "react-icons/io5";
import { CiDeliveryTruck } from "react-icons/ci";
import { usa } from "@/assets";

const TopHeader = () => {
  return (
    <div className="bg-darkBg text-themeWhite text-sm font-medium">
      <Container className="flex items-center justify-between py-2">
        {/* Shipping Notice */}
        <p className="w-full md:w-auto text-sm flex items-center justify-center md:justify-normal font-medium">
          <CiDeliveryTruck className="text-[#ffb342] text-2xl mr-1" />
          Free Express shipping on orders $1000tk
        </p>

        {/* Right-side Options */}
        <div className="flex items-center text-sm font-semibold">
          {/* Language Selector */}
          <div className="border-r-[1px] border-r-gray-600 h-8 flex items-center px-6">
            <Image src={usa} alt="USA Flag" className="w-auto mr-1" />
            <p className="flex items-center gap-1">
              English
              <IoChevronDownSharp className="text-base mt-0.5" />
            </p>
          </div>

          {/* Currency Selector */}
          <div className="border-r-[1px] border-r-gray-600 h-8 flex items-center px-6">
            <p className="flex items-center gap-1">
              USD
              <IoChevronDownSharp className="text-base mt-0.5" />
            </p>
          </div>

          {/* Settings Dropdown */}
          <p className="flex items-center gap-1 px-6 cursor-pointer">
            Settings
            <IoChevronDownSharp className="mt-1" />
          </p>
        </div>
      </Container>
    </div>
  );
};

export default TopHeader;
