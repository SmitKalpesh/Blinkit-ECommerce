import React, { useState } from "react";
import toast from "react-hot-toast";
import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [data, setData] = useState({
    email: ""
    
  });


  const navigate = useNavigate();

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
        ...SummaryApi.forgotPassword,
        data:data
      });
      
     
      if(response.data.success){
           toast.success(response.data.message)
           navigate("/verify-otp",{
            state:data
           })
           setData({
            email:""
        
           })
           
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
      <div className="bg-white my-4 w-full max-w-lg mx-auto rounded p-7">
        
        <p className="font-semi-bold text-lg">Forgot Password</p>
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

        
         

          <button
            disabled={!validValue}
            className={`${
              validValue ? "bg-green-800 hover:bg-green-700" : "bg-gray-500"
            }  text-white py-2 rounded font-semi-bold my-3 tracking-wider`}
          >
            Send Otp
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
      </div>
    </section>
  );
};

export default ForgotPassword;

