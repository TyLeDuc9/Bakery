import React from "react";
import { FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";
import Logo from "../assets/logo/LOGO.png";
import { DropdownMenu } from "../components/DropdownMenu";

export const Header = () => {
  const navMenuLeft = [
    {
      name: "Giới thiệu",
      path: "/gioi-thieu",
      children: [
        { name: "Về chúng tôi", path: "/gioi-thieu/section-1" },
        { name: "Tầm nhìn - Sứ mệnh - GTCL", path: "/gioi-thieu/section-2" },
        { name: "Quá trình phát triển", path: "/gioi-thieu/section-3" },
        { name: "Hoạt động vì cộng đồng", path: "/gioi-thieu/section-4" },
        { name: "Thông điệp người sáng lập", path: "/gioi-thieu/section-5" },
      ],
    },
    {
      name: "Sản phẩm",
      path: "/san-pham",
      children: [
        { name: "Bánh Mousse", path: "/san-pham/banh-mousse" },
        { name: "Bánh Hộp Thiếc", path: "/san-pham/banh-hop-thiec" },
      ],
    },
    { name: "Chính sách", path: "/chinh-sach" },
    {
      name: "Thư viện",
      path: "/thu-vien",
      children: [
        { name: "Thư viện ảnh", path: "/thu-vien/anh" },
        { name: "Catalogue", path: "/thu-vien/catalogue" },
      ],
    },
  ];

  const navMenuRight = [
    { name: "Tin tức", path: "/tin-tuc" },
    { name: "Liên hệ", path: "/lien-he" },
  ];
  const hoverUnderlineClass = `
  relative pb-1 text-gray-800 hover:text-rose-600 transition-colors
  after:absolute after:left-1/2 after:bottom-0 after:h-[3px] after:w-0 after:bg-rose-600
  after:transition-all after:duration-300 after:ease-out
  hover:after:w-full hover:after:-translate-x-1/2
`;

  return (
    <header className="w-[90%] mx-auto py-4 playfair-display">
      <div className="grid grid-cols-3 items-center">
        {/* Menu bên trái */}
        <ul className="flex justify-start gap-10 font-bold text-[16px]">
          {navMenuLeft.map((item, index) =>
            item.children ? (
              <DropdownMenu
                key={index}
                title={item.name}
                path={item.path}
                childrenItems={item.children}
              />
            ) : (
              <li key={index}>
                <a
                  href={item.path}
                  className={hoverUnderlineClass}
                >
                  {item.name}
                </a>

              </li>
            )
          )}
        </ul>

        {/* Logo giữa */}
        <div className="flex justify-center">
          <img src={Logo} alt="Logo" className="w-28 object-contain" />
        </div>

        {/* Menu bên phải */}
        <div className="flex justify-end items-center gap-4 font-bold">
          <ul className="flex gap-10 text-[16px]">
            {navMenuRight.map((item, index) => (
              <li key={index}>
                <a className={hoverUnderlineClass} href={item.path}>{item.name}</a>
              </li>
            ))}
          </ul>

          <a href="/cart" className="hover:text-rose-600">
            <FaShoppingCart size={18} />
          </a>
          <button className="text-yellow-200 bg-white border border-yellow-200 
          rounded-full p-2.5 hover:bg-yellow-300 transition-colors cursor-pointer">
            <FaSearch size={16} />
          </button>

          <div className="flex items-center gap-1 text-[16px] font-bold">
            <FaUser size={18} />
            <button className="hover:bg-black hover:text-white rounded-sm duration-150 cursor-pointer p-1">Đăng nhập</button>/
            <button className="hover:bg-black hover:text-white rounded-sm duration-150 cursor-pointer p-1">Đăng ký</button>
          </div>
        </div>
      </div>
    </header>
  );
};
