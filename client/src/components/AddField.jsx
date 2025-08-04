import React from 'react'
import { IoMdCloseCircle } from "react-icons/io";

const AddField = ({close,value,onChange,submit}) => {
  return (
    <section className='fixed top-0 bottom-0 right-0 left-0 bg-neutral-900 bg-opacity-70 z-50 flex items-center justify-center p-4'>

        <div className='bg-white rounded p-4  w-full max-w-md'>
            <div className='flex items-center justify-between gap-3'>
            <h1 className='font-semibold'>Add Field</h1>
            <button onClick={close} className='hover:text-red-600'><IoMdCloseCircle size={25}/></button>
            </div>
            <input className='bg-blue-50 my-3 border p-2 outline-none focus-within:border-primary-100 w-full rounded' placeholder='Enter Field Name' value={value} onChange={onChange}></input>
            <button onClick={submit} className='bg-white px-4 border font-semibold border-primary-200 rounded mx-auto w-fit block hover:bg-primary-200'>Add Field</button>
        </div>
      
    </section>
  )
}

export default AddField
