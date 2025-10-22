import React from "react";

export const ProductCard = ({ item }) => {
  return (
    <div className="border border-blue-950 rounded-3xl overflow-hidden group cursor-pointer">
      <div className="overflow-hidden rounded-t-3xl">
        <img
          src={item.images[0]}
          alt={item.name}
          className="w-full h-80 object-cover rounded-t-3xl transform transition-transform duration-300 ease-in-out group-hover:scale-110"
        />
      </div>
      <div className="mt-3 text-center pb-3">
        <h3 className="font-bold text-blue-950 text-lg playfair-display">
          {item.name}
        </h3>
        <p className="text-rose-600 font-bold text-sm pt-4">
          <span className="text-blue-950">Giá từ: </span>
          {(item.price * 1000).toLocaleString("vi-VN")} VND
        </p>
      </div>
    </div>
  );
};
