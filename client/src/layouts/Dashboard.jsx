import React from 'react'
import UserMenu from '../components/UserMenu'
import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { motion } from "framer-motion";

const Dashboard = () => {
  const user =useSelector(state=>state.user)
  
  return (
    <section className='bg-white'>
      <motion.div className='container mx-auto p-3 grid lg:grid-cols-[250px,1fr]' initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}>
          {/*left for menu */}
        <div className='py-4 sticky top-24 max-h-[calc(100vh-96px)] overflow-auto hidden lg:block border-r-2'>
            <UserMenu/>
        </div>

          {/*right for content */}

        <div className='bg-white min-h-[75vh]'>
              <Outlet/>
        </div>

      </motion.div>
    </section>
  )
}

export default Dashboard
