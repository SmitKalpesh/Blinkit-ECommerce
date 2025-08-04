
import { useDispatch, useSelector } from "react-redux";
import { FaRegUserCircle } from "react-icons/fa";
import { useState } from "react";
import SummaryApi from "../common/SummaryApi";
import Axios from "../utils/axios";
import toast from "react-hot-toast";
import { updateAvatar } from "../store/userSlice";
import { IoCloseSharp } from "react-icons/io5";

const UserProfileAvatarEdit = ({close}) => {

    const user=useSelector(state =>state.user)
    const [loading,setloading]=useState(false)

    const dispatch=useDispatch()

    const handleUploadAvatarImage= async (e)=>{
        const file=e.target.files[0]

        if(!file){
            return
        }
        const formData = new FormData()
        formData.append("avatar",file)

     
        try {
               setloading(true)
             const response = await Axios({
            ...SummaryApi.uploadAvatar,
            data:formData
      
        })
            const {data:responseData} = response
            dispatch(updateAvatar(responseData.data.avatar))

         toast.success(response.data.message);
        } catch (error) {
            toast.error(error.message)
        }
        finally{
             setloading(false)
        }
       
    
    }
  return (
    <section className="fixed top-0 bottom-0 left-0 right-0 bg-neutral-900 bg-opacity-60 p-4  flex items-center justify-center">
       
      <div className="bg-white max-w-sm w-full rounded p-4 flex flex-col items-center justify-center">
         <button onClick={close} className="text-neutral-800 w-fit block ml-auto hover:text-primary-200">
        <IoCloseSharp size={30}/>

        </button>
        <div className="w-20 h-20 flex items-center justify-center rounded-full overflow-hidden">
          {user.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-full h-full " />
          ) : (
            <FaRegUserCircle size={65} />
          )}
        </div>
        <form onSubmit={(e)=>e.preventDefault()}>
            <label htmlFor="Uploadprofile">
             <div className=" hover:cursor-pointer border border-x-primary-200 hover:bg-primary-200 px-4 py-1 rounded  text-sm">
                
                {
                    loading ? "Loading...." : "Upload"
                }



                </div></label>
            <input onChange={handleUploadAvatarImage}type="file" id="Uploadprofile" className="hidden"></input>
        </form>
        
      </div>
     
    </section>
  );
};
export default UserProfileAvatarEdit;
