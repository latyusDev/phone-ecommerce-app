'use client'
import React from 'react'
import { CartProductType } from './ProductDetails';

interface SetQuantityProps{
    cartCounter?:boolean;
    cartProduct:CartProductType;
    handleIncrease:()=>void;
    handleDecrease:()=>void;

}
const btnStyles = 'border-[1.2px] border-slate-300 px-2 rounded cursor-pointer '

const SetQuantity:React.FC<SetQuantityProps> = ({ cartCounter,cartProduct,
    handleIncrease,
     handleDecrease,}) => {
  return (
    <div className='flex gap-8 items-center'>
        {
            cartCounter&&<p className='font-semibold'>QUANTITY</p>
        }
        <div className='flex gap-4 items-center text-base'>
            <button className={btnStyles} onClick={handleIncrease}>+</button>
            <p>{cartProduct.quantity}</p>
            <button className={btnStyles} onClick={handleDecrease}>-</button>
        </div>
    </div>
  )
}

export default SetQuantity