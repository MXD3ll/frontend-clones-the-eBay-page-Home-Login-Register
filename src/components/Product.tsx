import React from 'react'
import { Link } from 'react-router-dom';

function Product({ name,image }:{name:string; image:string}) {
  return (
    <div className='shadow-sm p-3 flex flex-col items-center justify-center '>
        <div className=''>
            <Link to=''>
            <img src={image} className='w-40 h-40 rounded-4xl hover:scale-109 transition-all duration-300'/>
            </Link>
        </div>
        <div>
            <p>{name}</p>
        </div>
    </div>
  )
}
export default Product