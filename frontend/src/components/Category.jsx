import React, { useState } from 'react'
import categoryProducts from '../data/category'

export const Category = () => {
  const [imgIndex, setImgIndex] = useState(0)

  return (
    <div className="w-[90%] mx-auto py-10 playfair-display">
      <div className="flex">
        {/* Cột trái */}
        <div className="w-1/2 bg-[#fff9f1] flex flex-col justify-center pl-[10%] h-[60vh]">
          <h2 className="text-[#001a36] text-3xl font-bold py-4">
            Danh mục sản phẩm
          </h2>

          {categoryProducts.map((item, index) => (
            <div
              key={index}
              onMouseEnter={()=>setImgIndex(index)}
              className={`text-2xl py-4 cursor-pointer transition-all duration-300 px-2
                 ${imgIndex === index
                  ? 'text-[#fff9f1] bg-[#001a36] w-[80%] rounded-xl scale-105'
                  : 'text-[#001a36] w-[80%]'
                }`}
            >
              0{index + 1}. {item.name}
            </div>
          ))}
        </div>

        {/* Cột phải */}
        <div className="w-1/2 flex justify-center items-center">
          <img
            src={categoryProducts[imgIndex].image}
            alt={categoryProducts[imgIndex].name}
            className="w-full h-[60vh] object-cover transition-all duration-500 rounded-r-3xl"
          />
        </div>

      </div>
    </div>
  )
}
