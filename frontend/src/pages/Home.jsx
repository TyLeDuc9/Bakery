import React from 'react'
import { Banner } from '../components/Banner'
import { FeatureProduct } from '../components/FeatureProduct'
import { Category } from '../components/Category'

export const Home = () => {
  return (
    <div>
      <Banner />
      <FeatureProduct />
      <Category/>
    </div>
  )
}
