import React from 'react'
import { IoIosClose } from "react-icons/io";
import { motion } from "framer-motion";

const ConfirmBox = ({cancel,confirm,close}) => {
  return (
    <motion.div className='fixed top-0 bottom-0 right-0 left-0 z-50 p-4 bg-neutral-800 bg-opacity-70 flex justify-center items-center'  initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}>
      <div className='bg-white w-full max-w-md p-4 rounded'>
            <div className='flex justify-between items-center gap-3'>
                <h1 className='font-semibold'>Delete Permanently</h1>
                <button onClick={close}><IoIosClose size={25}/>
</button>
            </div>
            <p className='my-4'>Delete Permanently?</p>
            <div className='w-fit ml-auto gap-3 flex items-center'>
                <button className='px-3 py-1 border rounded border-red-500 text-red-500 hover:text-white hover:bg-red-600' onClick={cancel}>Cancel</button>
                <button className='px-3 py-1 border rounded hover:bg-green-600 border-green-600 text-reen-600 hover:text-white' onClick={confirm}>Confirm</button>
            </div>
      </div>
    </motion.div>
  )
}

export default ConfirmBox
