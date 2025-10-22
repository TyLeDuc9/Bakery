import React from "react";
import Slider from "react-slick";
import featureProduct from "../data/data";
import { ProductCard } from "./ProductCard";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChevronLeft, FaChevronRight, FaArrowRight } from "react-icons/fa";

const NextArrow = ({ onClick }) => (
  <div
    className="absolute right-[-3px] top-1/2 transform -translate-y-1/2 
             bg-white/40 text-blue-950 p-2 rounded-full cursor-pointer 
             z-10 backdrop-blur-sm hover:bg-white/60 transition"
    onClick={onClick}
  >
    <FaChevronRight />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div
    className="absolute -left-1 top-1/2 transform -translate-y-1/2 
             bg-white/40 text-blue-950 p-2 rounded-full cursor-pointer 
             z-10 backdrop-blur-sm hover:bg-white/60 transition"
    onClick={onClick}
  >
    <FaChevronLeft />
  </div>
);

export const FeatureProduct = () => {
  const settings = {
    dots: false,
    infinite: false,
    autoplay: false,
    autoplaySpeed: 3000,
    speed: 600,
    slidesToShow: 5,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="w-[90%] mx-auto py-10 relative">
      <h1 className="text-center text-3xl playfair-display font-bold mb-8">
        Sản phẩm nổi bật
      </h1>

      <Slider {...settings}>
        {featureProduct.map((item, index) => (
          <div key={index} className="px-4">
            <ProductCard item={item} />
          </div>
        ))}
      </Slider>

      {/* ✅ Căn giữa nút "Xem thêm" */}
      <div className="flex justify-center mt-8 ">
        <button
          className="group flex items-center gap-2 px-4 py-2 bg-[#ffcf83] 
                     text-blue-950 font-semibold text-sm rounded-lg hover:text-white hover:bg-blue-950
                     cursor-pointer duration-200 ease-in-out
                    "
        >
          <span>Xem thêm</span>
          <FaArrowRight className="" />
        </button>
      </div>
    </div>
  );
};
