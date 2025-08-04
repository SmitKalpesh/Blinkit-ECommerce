import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { IoIosEyeOff } from "react-icons/io";
import toast from "react-hot-toast";
import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import AxiosToastError from "../utils/AxiosToastError";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Register = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate=useNavigate()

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

    if (data.password !== data.confirmPassword) {
      toast.error("Passwords Do not Match");

      return;
    }

    try {
      const response = await Axios({
        ...SummaryApi.register,
        data:data
      });
      
      if(!response.data.success){
        toast.error(response.data.message)
      }
      if(response.data.success){
           toast.success(response.data.message)
           setData({
            name:"",
            email:"",
            password:"",
            confirmPassword:""
           })
           navigate("/login")
      }
       
      
      
    } catch (error) {
      AxiosToastError(error.message)
    }
  };
  return (
    <section className="w-full container mx-auto px-2">
      <motion.div className="bg-white my-4 w-full max-w-lg mx-auto rounded p-7" initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}>
        <p>Welcome to Binkeyit</p>

        <form className="grid gap-4 mt-6" onSubmit={handleSubmit}>
          <div className="grid gap-1 ">
            <label htmlFor="name">Name:</label>
            <input
              id="name"
              type="text"
              name="name"
              autoFocus
              className="bg-blue-50 p-2 border rounded outline-none focus-within:border-primary-200"
              value={data.name}
              onChange={handleChange}
              placeholder="Enter your name"
            ></input>
          </div>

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
                className="w-full outline-none"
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
          </div>

          <div className="grid gap-1  ">
            <label htmlFor="confirmPassword">Confirm Password:</label>
            <div className="bg-blue-50 p-2 border rounded flex items-center focus-within:border-primary-200">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                className="w-full outline-none"
                value={data.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
              ></input>

              <div
                className="cursor-pointer"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
              >
                {showConfirmPassword ? <FaRegEye /> : <IoIosEyeOff />}
              </div>
            </div>
          </div>

          <button
            disabled={!validValue}
            className={`${
              validValue ? "bg-green-800 hover:bg-green-700" : "bg-gray-500"
            }  text-white py-2 rounded font-semi-bold my-3 tracking-wider`}
          >
            Register
          </button>
        </form>

        <p>
          Already have an account? <Link to={"/login"} className="font-semibold text-green-700 hover:text-green-800">Login</Link>
        </p>
      </motion.div>
    </section>
  );
};

export default Register;
