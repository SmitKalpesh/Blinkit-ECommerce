import React from 'react'
import { displayPriceinRupees } from '../utils/DisplayPriceInRupees'
import { IoIosFlash } from "react-icons/io";
import { Link } from 'react-router-dom';
import ProductDisplayPage from '../pages/ProductDisplayPage';
import { validUrlConvert } from '../utils/validUrlConvert';

const CardProduct = ({data}) => {

    const url=`product/${validUrlConvert(data.name)}-${data._id}`
    
  return (
    <Link to={url} className="border py-2 lg:p-4 grid gap-1 lg:gap-3 max-w-36 lg:min-w-48 rounded">
      <div className="min-h-20 w-full mx-h-24 lg:max-h-32 rounded overflow-hidden">
        <img src={data.image[0]} className='h-full w-full object-scale-down lg:scale-125'></img>
      </div>
      <div className="p-1 flex items-center rounded  text-green-600 bg-green-100 text-xs w-fit  mt-4 ">
            <IoIosFlash size={20}/>{Math.floor(Math.random() * 4) + 8} min
      </div>
      <div className="px-2 lg:px-0 font-medium text-ellipsis lg:text-base text-sm line-clamp-2">2
        {data.name}
      </div>
      <div className="w-fit px-2 lg:px-0 text-sm lg:text-base">
      {data.unit} Unit</div>
      <div>
        <div className="px-2 lg:px-0 flex items-cente justify-between gap-1 lg:gap-3 text-sm lg:text-base">
          <div className="font-semibold">{displayPriceinRupees(data.price)}</div>
          <div className="">
            <button className='bg-green-600 text-white px-2 lg:px-4 py-1 rounded hover:bg-green-700'>Add</button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default CardProduct
