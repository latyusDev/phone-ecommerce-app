import Container from '@/components/Container';
import ProductDetails from '@/components/products/ProductDetails';
import { product } from '@/utils/products';
import React from 'react'
interface IParams{
    id?:string;
}

const Product = async({params}:{params:Promise<IParams>|undefined}) => {
    console.log(params)
  return (
    <div className='p-8'>
         <Container>
            <ProductDetails product={product}/>
        </Container>
    </div>
  )
}

export default Product