import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FaRegUserCircle } from "react-icons/fa";
import UserProfileAvatarEdit from '../components/UserProfileAvatarEdit';
import Axios from '../utils/axios';
import SummaryApi from '../common/SummaryApi';
import toast from 'react-hot-toast';
import { setUserDetails } from '../store/userSlice';
import fetchUserDetails from '../utils/fetchUserDetails';
import { motion } from "framer-motion";


const Profile = () => { 
const user=useSelector(state =>state.user)

const [openProfileAvatarEdit , setProfileAvatarEdit]
=useState(false)

 const dispatch=useDispatch()
const [userdata,setuserdata] = useState({
  name:user.name,
  mobile:user.mobile,
  email:user.email
})

useEffect(()=>{
  setuserdata({
     name:user.name,
  mobile:user.mobile,
  email:user.email
  })
},[user])

const [loading,setloading]=useState(false)

const handleOnChange=(e)=>{
  const {name,value} = e.target

  setuserdata((prev)=>{
    return{
      ...prev,
      [name]:value
    }
  })
}

const handleOnSubmit=async(e)=>{
    e.preventDefault()
    try {
      setloading(true)

      const response=await Axios({
        ...SummaryApi.uploadUserDetails,
        data:userdata
      })
      const {data:responseData} = response
      if(responseData.success){
        toast.success(responseData.message)
         const userData= await fetchUserDetails()
       
        dispatch(setUserDetails(userData.data))
      }
    } catch (error) {
      toast.error(error.message)
    }
    finally{
      setloading(false)
    }
}


  return (
    <motion.div className='p-4' initial={{ opacity: 0, y: 200 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}>

      {/**Profile upload and display image */}
      <div className='w-20 h-20 bg-red-500 flex items-center justify-center rounded-full overflow-hidden'>

          {
            user.avatar ?(
              <img src={user.avatar} alt={user.name} className='w-full h-full '/>
            ):(
              <FaRegUserCircle size={65}/>
            )
          }

      </div>
      <button onClick={()=>setProfileAvatarEdit(true)}className='text-sm border px-3 py-1 rounded-full mt-5 min-w-20 border-primary-100 hover:border-x-primary-200 hover:bg-primary-200'>Edit</button>
         {
          openProfileAvatarEdit &&(
            
            <UserProfileAvatarEdit close={()=>setProfileAvatarEdit(false)}/>
          )
         }
         
         {/**display name,email,mobile number */}
         <form className='my-5 grid gap-4' onSubmit={handleOnSubmit}>
          <div className='grid'>
            <label htmlFor="name">Name</label>
            <input id="name" type="text" placeholder='enter your name' className='p-2 bg-blue-50 outline-none border focus-within:border-primary-200 rounded' value={userdata.name} onChange={handleOnChange} name="name"required/>
          </div>
          <div className='grid'>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder='enter your mail' className='p-2 bg-blue-50 outline-none border focus-within:border-primary-200 rounded' value={userdata.email} onChange={handleOnChange} name="email" required />
          </div>

          <div className='grid'>
            <label htmlFor="mobile">Mobile</label>
            <input id="mobile" type="text" placeholder='enter your mail' className='p-2 bg-blue-50 outline-none border focus-within:border-primary-200 rounded' value={userdata.mobile} onChange={handleOnChange} name="mobile" required/>
          </div>
          

          <button className='border px-4 py-2 font-semibold hover:bg-primary-200 border-primary-100 text-primary-200 hover:text-black'>
            {
              loading? "Loading..." : "Submit"
            }
          </button>
         </form>
    </motion.div>

  )
}

export default Profile
