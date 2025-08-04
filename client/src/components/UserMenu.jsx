import React from 'react'
import Axios from '../utils/axios'
import { useDispatch, useSelector } from 'react-redux'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { HiOutlineExternalLink } from "react-icons/hi";
import { motion } from "framer-motion";

import Divider from './Divider'
import SummaryApi from '../common/SummaryApi'
import { logout } from '../store/userSlice'
import toast from 'react-hot-toast'
import isAdmin from '../utils/isAdmin';


const UserMenu = ({close}) => {

// console.log(typeof(close))
    
    const user=useSelector((state)=>state.user)
    const navigate=useNavigate()
  
    const dispatch=useDispatch()
    const handleLogout=async()=>{
      try {
         const response=await Axios({
          ...SummaryApi.logout
          
        })
        if(response.data.success){
           if(close){
              close()
            }
         dispatch(logout())
         localStorage.clear()
         toast.success(response.data.message)
         navigate("/")
         
         
        }
      } catch (error) {
        toast.error(error.message)
      }
       
    }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}>
    <div className='font-semibold'> My Account</div>
    <div className='text-sm flex gap-2 items-center'>
      <span className='max-w-52 text-ellipsis line-clamp-1'>{user.name || user.mobile} <span className='font-medium text-red-600'> {user.role === "ADMIN" ? "Admin" : ""}</span></span>
    <Link to={"/dashboard/profile"}><HiOutlineExternalLink size={18} className='hover:text-primary-200'/></Link>
    </div>
    <Divider/>
    <motion.div className='text-sm grid gap-2' >
        {
          isAdmin(user.role) && (
              <Link to={"/dashboard/category"} className='px-2 hover:bg-yellow-100'>Category</Link>
          )
        }

        {
          isAdmin(user.role) && (
         
            <Link to={"/dashboard/subcategory"} className='px-2 hover:bg-yellow-100'>Sub Category</Link>
          )
        }

        {
          isAdmin(user.role) && (
               <Link to={"/dashboard/upload-product"} className='px-2 hover:bg-yellow-100'>Upload Product</Link>
          )
        }
        {
          isAdmin(user.role) && (
              <Link to={"/dashboard/product-admin"} className='px-2 hover:bg-yellow-100'>Products</Link>
          )
        }
      
       
   
       
        <Link to={"/dashboard/My-Orders"} className='px-2 hover:bg-yellow-100'>My Orders</Link>
        <Link to={"/dashboard/Address"} className='px-2 hover:bg-yellow-100'>Saved Addresses</Link>
        <button onClick={handleLogout} className='text-left px-2  font-semibold hover:text-red-500'>Logout</button>
    </motion.div>
    </motion.div>
  )
}

export default UserMenu
