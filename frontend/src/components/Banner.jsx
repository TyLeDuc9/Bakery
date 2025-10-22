import React from 'react'
import Banner1 from '../assets/banner/Banner.jpg'

export const Banner = () => {
  return (
    <div className="w-full relative">
      <img
        src={Banner1}
        alt="Banner"
        className="w-full object-cover"
      />

      {/* 👇 Lớp phủ bóng chỉ phần dưới */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
    </div>
  )
}
