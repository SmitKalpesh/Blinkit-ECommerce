import React from 'react'
import { IoClose } from 'react-icons/io5'
import { motion } from 'framer-motion'

const ViewImage = ({url,close}) => {
  return (

    <motion.div className='fixed top-0 right-0 left-0 bottom-0 bg-neutral-900 bg-opacity-70 flex justify-center items-center z-50 p-4' initial={{ opacity: 0}}
              animate={{ opacity: 1 }}
            exit={{ opacity: 0}}
              transition={{ duration: 0.3 }}>
      <div className='w-full max-w-md max-h-[70vh] p-4 bg-white'>
        <button onClick={close} className='w-fit ml-auto block'><IoClose size={25} className='hover:text-red-600 '/></button>
        <img src={url} alt="View" className='w-full h-full object-scale-down' />
      </div>
  
    </motion.div>
   
  )
}

export default ViewImage
