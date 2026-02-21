'use client';
import React from 'react'
import { CartProductType, selectedImgType } from './ProductDetails';

interface SetColorProps{
    images: selectedImgType[],
    cartProduct:CartProductType,
    handleColorSelect:(value:selectedImgType)=>void
}

const SetColor: React.FC<SetColorProps> = ({images,cartProduct,handleColorSelect}) => {
    console.log(cartProduct,'cartProduct')

  return ( 
    <div>
        <div className='flex gap-4 items-center '>
            <p className='font-semibold'>COLOR:</p>
            <div>
                {
                    images.map(image=>{
                        return (
                            <div key={image.color} onClick={()=>handleColorSelect(image)} className={`size-7 rounded-full border-teal-300 flex items-center justify-center
                             ${cartProduct.selectedImg.color == image.color? 'border-[1.5px]':'border-none'}`}>
                                <div style={{background:image.colorCode}} 
                                className='size-5 rounded-full border-[1.2px] border-slate-300 cursor-pointer'></div>
                            </div>
                        )
                    })
                }
            </div>

        </div>
    </div>
  )
}

export default SetColor