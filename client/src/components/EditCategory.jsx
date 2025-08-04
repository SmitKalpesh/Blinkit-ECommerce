import React, { useState } from "react";
import { IoCloseCircle } from "react-icons/io5";
import uploadImage from "../utils/uploadImage";
import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast";
import { motion } from "framer-motion";


const EditCategory = ({ close ,fetchData,data:CategoryData}) => {

     const [data, setdata] = useState({
    _id:CategoryData._id,
    name: CategoryData.name,
    image: CategoryData.image,
  });


  const[loading,setloading]=useState(false)

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setdata((preve) => {
      return {
        ...preve,
        [name]: value,
      };
    });
  };

    const handleSubmit=async(e)=>{
        e.preventDefault()

        try {
          setloading(true)
          const response =await Axios({
            ...SummaryApi.updateCategory,
            data:data
          })
          const {data:responseData}=response

          if(responseData.success){
            toast.success(responseData.message)
            close()
            fetchData()
          }
        } catch (error) {
          toast.error("error")
        }
        finally{
          setloading(false)
        }
    }
  
    const handleUploadCategoryImage=async(e)=>{
        const file=e.target.files[0]

        if(!file){
            return
        }
        setloading(true)
        const response=await uploadImage(file)

        const {data:ImageResponse}= response
        setloading(false)
        setdata((preve)=>{
            return{
              ...preve,
              image:ImageResponse.data.url
            }
        })

        
        
    }

    
  return (
 
    <section className="fixed top-0 bottom-0 left-0 right-0 bg-neutral-800 bg-opacity-60 p-4 flex items-center justify-center">
          <motion.div className="bg-white max-w-4xl w-full rounded p-4"  initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}>
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-semibold">Update Category</h1>
              <button
                onClick={close}
                className="text-neutral-800 w-fit block ml-auto"
              >
                <IoCloseCircle size={28} className="hover:text-primary-200" />
              </button>
            </div>
            <form className="my-4 grid gap-2" onSubmit={handleSubmit}>
              <div className="grid gap-2">
                <label htmlFor="categoryName">Name</label>
                <input
                  type="text"
                  id="categoryName"
                  placeholder="Enter category name"
                  value={data.name}
                  name="name"
                  onChange={handleOnChange}
                  className="bg-blue-50 p-2 border rounded outline-none focus-within:border-primary-200"
                />
              </div>
              <div className="grid gap-2">
                <p>Image</p>
                <div className="flex gap-4 flex-col lg:flex-row items-center">
                  <div className="border bg-blue-50 h-36 lg:w-36 flex items-center justify-center rounded">
                    {
                      data.image ? (
                        <img alt="category" src={data.image} className="w-full h-full object-scale-down">
                          
                        </img>
                      ):(
                        <p className="text-sm text-neutral-500">No Image</p>
                        
                      )
                    }
                    
                  </div>
                  <label htmlFor="uploadCategoryImage">
                        <div  className={`
                    ${!data.name? "bg-gray-300" :"border-x-primary-200 hover:bg-primary-100"}
                    px-4 py-2 rounded cursor-pointer border font-medium
                    `}>
                      {
                        loading ? "Loading..." : "Upload Image"
                      }
                    </div>
                    <input type="file" id="uploadCategoryImage" className="hidden" disabled={!data.name} onChange={handleUploadCategoryImage}/>
                  </label>
                  
                </div>
              </div>
    
              <button className={`
                ${data.name && data.image ? "bg-primary-200" : "bg-slate-200"}
                py-2
                font-semibold
                `}>Update Category</button>
            </form>
          </motion.div>
        </section>
  )
}

export default EditCategory
