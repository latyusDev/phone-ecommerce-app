'use client'
import { priceFormat } from '@/utils/priceFormat'
import { productRating } from '@/utils/products'
import { truncateText } from '@/utils/truncateText'
import { Rating } from '@mui/material'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

interface ProductCardProps{
    data:any
}

const ProductCard:React.FC<ProductCardProps> = ({data}) => {
    const router = useRouter()
  return (
    <div className='col-span-1 cursor-pointer border-[1.2px]
     border-slate-200 bg-slate-50 rounded-sm p-2 transition
      hover:scale-105 text-center text-sm ' onClick={()=>router.push(`product/${data.id}`)}>
        <div className='flex flex-col items-center w-full gap-1 '>
            <div className='aspect-square overflow-hidden relative w-full'>
                <Image src={data.images[0].image} alt={data.name||'product-item'} fill className='size-full object-contain '  />
            </div>
            <p className='mt-4'>{truncateText(data.name)}</p>
            <Rating value={productRating(data)} readOnly/>
            <p>{data.reviews.length} review{data.reviews.length == 1 ?'':'s'}</p>
            <p className='font-semibold '>{priceFormat(data.price)}</p>
            <div></div>
            <div></div>
        </div>
    </div>
  )
}

export default ProductCard