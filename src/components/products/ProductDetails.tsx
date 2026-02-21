'use client'
import React, { useCallback, useState } from 'react'
import Container from '../Container'
import { Rating } from '@mui/material'
import { productRating } from '@/utils/products'
import SetColor from './SetColor'
import SetQuantity from './SetQuantity'
interface ProductDetailsProps{
    product:any
}
export type selectedImgType = {
    color:string,
    colorCode:string,
    imag:string,
}

export type CartProductType = {
    id:string,
    name:string,
    description:string,
    category:string,
    brand:string,
    selectedImg:selectedImgType,
    quantity:number,
    price:number,
    
}

const ProductDetails = ({product}:ProductDetailsProps) => {

    const [cartProduct,setCartProduct] = useState<CartProductType>({
    id: product.id,
    name:product.name,
    description: product.description,
    category:product.category,
    brand:product.brand,
    selectedImg:{...product.images[0]},
    quantity:1,
    price:product.price,
    
})

console.log(cartProduct.selectedImg)
const handleColorSelect = useCallback((value:selectedImgType)=>{
    console.log(value)
setCartProduct((prev)=>{
    return {...prev,selectedImg:value}
})
},[cartProduct.selectedImg])
const handleIncrease = useCallback(()=>{
     if(cartProduct.quantity === 99){
        return
    }
    setCartProduct((prev)=>{
        return {...prev,quantity:++prev.quantity}
    })
},[cartProduct])
const handleDecrease = useCallback(()=>{
    if(cartProduct.quantity === 1){
        return
    }
    setCartProduct((prev)=>{
        return {...prev,quantity:--prev.quantity}
    })
},[cartProduct])

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
       <div>
            images
       </div>
       <div className='flex flex-col gap-1 text-slate-500'>
        <h2 className='text-3xl font-medium text-slate-700'>{product.name}</h2>
       <div className='flex items-center gap-2'>
         <Rating value={productRating(product)} readOnly />
        <p>{product.reviews.length} reviews</p>
       </div>
       <Horizontal/>
       <p>{product.description}</p>
       <Horizontal/>
       <div>
                <div className='flex gap-2'>
                    <p className='font-semibold '>Category: </p>
                    <p>{product.category}</p>
                </div>
            <div className='flex gap-2'>
                    <p className='font-semibold '>Brand: </p>
                    <p>{product.brand}</p>
            </div>
            </div>
            <p className={`${product.inStock ? 'text-teal-400':'text-red-400'}`}>{product.inStock?'In stock':'Out of stock'}</p>
      <Horizontal/>
      <SetColor 
      handleColorSelect={handleColorSelect}
      cartProduct={cartProduct} images={product.images}/>
    <SetQuantity
    cartProduct={cartProduct}
    handleIncrease={handleIncrease}
     handleDecrease={handleDecrease}
    />
     <Horizontal/>
      <p>quantity</p>
      <Horizontal/>
      <button>Add to cart</button>
       </div>
    </div>
  )
}

export default ProductDetails
const Horizontal  = ()=>{
    return <hr className='w-[30%] my-2' />
}