import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { IoIosEyeOff } from "react-icons/io";
import toast from "react-hot-toast";
import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import AxiosToastError from "../utils/AxiosToastError";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import fetchUserDetails from "../utils/fetchUserDetails";
import { useDispatch } from "react-redux";
import { setUserDetails } from "../store/userSlice";
import { motion } from "framer-motion";

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const dispatch=useDispatch()

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const validValue = Object.values(data).every((el) => el);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios({
        ...SummaryApi.login,
        data:data
      });
      
     
      if(response.data.success){
           toast.success(response.data.message)
           localStorage.setItem("accessToken",response.data.data.accesstoken)
           localStorage.setItem("refreshToken",response.data.data.refreshtoken)
          const userDetails=await fetchUserDetails()

          dispatch(setUserDetails(userDetails.data))

           setData({
            email:"",
            password:""
        
           })

           navigate("/")
      }
       
      
      
    } catch (error) {
        
        if(error.response){
            toast.error(error.response.data.message)
        }
        else{
            toast.error(error)
        }
    }
  };
  return (
    <section className="w-full container mx-auto px-2">
      <motion.div className="bg-white my-4 w-full max-w-lg mx-auto rounded p-7" initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}>
        

        <form className="grid gap-4 py-4" onSubmit={handleSubmit}>
          

          <div className="grid gap-1 ">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              type="email"
              name="email"
              className="bg-blue-50 p-2 border rounded outline-none focus-within:border-primary-200"
              value={data.email}
              onChange={handleChange}
              placeholder="Enter your email"
            ></input>
          </div>

          <div className="grid gap-1  ">
            <label htmlFor="password">Password:</label>
            <div className="bg-blue-50 p-2 border rounded flex items-center focus-within:border-primary-200">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                className="w-full outline-none bg-transparent"
                value={data.password}
                onChange={handleChange}
                placeholder="Enter your password"
              ></input>

              <div
                className="cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FaRegEye /> : <IoIosEyeOff />}
              </div>
            </div>
            <Link to={"/forgot-password"} className="block ml-auto hover:text-primary-200" >Forgot Password?</Link> 
          </div>

         

          <button
            disabled={!validValue}
            className={`${
              validValue ? "bg-green-800 hover:bg-green-700" : "bg-gray-500"
            }  text-white py-2 rounded font-semi-bold my-3 tracking-wider`}
          >
            Login
          </button>
        </form>

        <p>
          Don't have an account ? <Link
            to={"/register"}
            className="font-semibold text-green-700 hover:text-green-800"
          >
             Register
          </Link>
          
        </p>
      </motion.div>
    </section>
  );
};

export default Login;
