import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export const DropdownMenu = ({ title, path, childrenItems = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const underLine = `flex items-center hover:text-rose-600 
        relative pb-1 text-gray-800 transition-colors
             after:absolute after:left-1/2 after:bottom-0 after:h-[3px] after:w-0 after:bg-rose-600
             after:transition-all after:duration-300 after:ease-out
             hover:after:w-full hover:after:-translate-x-1/2`
  return (
    <li
      className="relative list-none"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Tiêu đề chính */}
      <a
        href={path}
        className={underLine}
      >
        {title}
        {childrenItems.length > 0 &&
          (isOpen ? <FaChevronUp className="text-xs mt-1" /> : <FaChevronDown className="text-xs mt-1" />)}
      </a>

      {/* Menu con */}
      {childrenItems.length > 0 && (
        <div
          className={`absolute -left-2 top-14 mt-1 bg-white border border-gray-200  shadow-lg min-w-[250px] z-50 
            transform transition-all duration-300 ease-in-out origin-top
            ${isOpen ? "opacity-100 scale-y-100 visible" : "opacity-0 scale-y-0 invisible"}`}
        >
          <ul className="">
            {childrenItems.map((child, index) => (
              <li key={index}>
                <a
                  href={child.path}
                  className="block px-4 py-2 text-sm hover:bg-rose-50 hover:text-rose-600 transition whitespace-nowrap"
                >
                  {child.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
};
