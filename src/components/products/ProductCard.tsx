'use client'
import { truncateText } from '@/utils/truncateText'
import Image from 'next/image'
import React from 'react'

interface ProductCardProps{
    data:any
}

const ProductCard:React.FC<ProductCardProps> = ({data}) => {
    console.log(data.images[0].image)
  return (
    <div className='col-span-1 cursor-pointer border-[1.2px]
     border-slate-200 bg-slate-50 rounded-sm p-2 transition
      hover:scale-105 text-center text-sm '>
        <div className='flex flex-col items-center w-full gap-1 '>
            <div className='aspect-square overflow-hidden relative w-full'>
                {/* <Image src={(Array.isArray(data.images)?data.image:data.images[0].image)||'/banner-image.png'} alt={data.name||'product-item'} fill className='size-full object-contain '  /> */}
                <Image src={data.images[0].image} alt={data.name||'product-item'} fill className='size-full object-contain '  />
            </div>
            <p className='mt-4'>
                    {truncateText(data.name)}
            </p>
            <div></div>
            <div></div>
            <div></div>
        </div>
    </div>
  )
}

export default ProductCard