import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const VerifyOtp = () => {
  const [data, setData] = useState(["", "", "", "", "", ""]);

  
  const inputRef = useRef([]);

  const navigate = useNavigate();


  const location=useLocation()

  

  useEffect(()=>{
        if(!location.state?.email){
            navigate("/forgot-password")
        }
  },[location, navigate])
  const validValue = data.every((el) => el);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios({
        ...SummaryApi.verifyOtp,
        data: {
            otp:data.join(""),
            email:location.state?.email
        },
      });

      if (response.data.success) {
        toast.success(response.data.message);
        setData(["", "", "", "", "", ""]);
        navigate("/reset-password",{
            state:{
                data: response.data,
                email:location.state.email
            }
      })
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error(error);
      }
    }
  };
  return (
    <section className="w-full container mx-auto px-2">
      <div className="bg-white my-4 w-full max-w-lg mx-auto rounded p-7">
        <p className="font-semi-bold text-lg">OTP Verification</p>
        <form className="grid gap-4 py-4" onSubmit={handleSubmit}>
          <div className="grid gap-1 ">
            <label htmlFor="otp">Enter Otp:</label>
            <div className="flex items-center gap-2 justify-between mt-4">
              {data.map((element, index) => {
                return (
                  <input
                    key={"otp" + index}
                    id="otp"
                    ref={(ref) => {
                      inputRef.current[index] = ref;
                      return ref;
                    }}
                    value={data[index]}
                    onChange={(e) => {
                      const value = e.target.value;
                      const newData = [...data];
                      newData[index] = value;
                      setData(newData);

                      if (value && index < 5) {
                        inputRef.current[index + 1].focus();
                      }
                    }}
                    maxLength={1}
                    type="text"
                    name="otp"
                    className="bg-blue-50 w-full max-w-16 p-2 border rounded outline-none focus-within:border-primary-200 text-center font-semibold"
                  ></input>
                );
              })}
            </div>
          </div>

          <button
            disabled={!validValue}
            className={`${
              validValue ? "bg-green-800 hover:bg-green-700" : "bg-gray-500"
            }  text-white py-2 rounded font-semi-bold my-3 tracking-wider`}
          >
            Verify Otp
          </button>
        </form>

        <p>
          Don't have an account ?{" "}
          <Link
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

export default VerifyOtp;
