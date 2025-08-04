import React, { useState } from "react";
import { IoCloseCircle } from "react-icons/io5";
import uploadImage from "../utils/uploadImage"; // make sure this is correctly imported
import { useSelector } from "react-redux";
import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast";
import { motion } from "framer-motion";



const EditSubCategory = ({ close,data,fetchData }) => {
  const [subCategoryData, setSubCategoryData] = useState({
    _id:data._id,
    name: data.name,
    image: data.image,
    category: data.category || [],
  });

  const allCategory=useSelector(state=>state.product.allCategory)

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSubCategoryData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUploadCategoryImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const response = await uploadImage(file);
      const { data: ImageResponse } = response;

      setSubCategoryData((prev) => ({
        ...prev,
        image: ImageResponse.data.url,
      }));
    } catch (err) {
      console.error("Image upload failed:", err);
    }
  };
  const handleRemoveCategorySelected=(categoryId)=>{
          const index = subCategoryData.category.findIndex(el=>el._id ===categoryId)
          subCategoryData.category.splice(index,1)
          setSubCategoryData((prev)=>{
                  return{
                    ...prev

                  }
                  
          })
  }

  const handleSubmitSubCategory=async(e)=>{
      e.preventDefault()
      try {
        const response=await Axios({
          ...SummaryApi.updateSubCategory,
          data:subCategoryData

        })

        const {data:responseData}= response

        if(responseData.success){
          toast.success(responseData.message)
          if(close){
            close()
          }
          if(fetchData){
            fetchData()
          }
        }
      } catch (error) {
          toast.error(error.message)
      }
  }

  return (
    <section className="fixed top-0 right-0 bottom-0 left-0 bg-neutral-800 bg-opacity-70 z-50 flex items-center justify-center p-4">
      <motion.div className="w-full max-w-5xl bg-white p-4 rounded" initial={{ opacity: 0, x: 200 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}>
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">Add Sub Category</h1>
          <button
            className="text-neutral-800 w-fit block ml-auto"
            onClick={close}
          >
            <IoCloseCircle size={28} className="hover:text-red-600" />
          </button>
        </div>

        <form className="my-4 grid gap-2" onSubmit={handleSubmitSubCategory}>
          <div className="grid gap-2">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              value={subCategoryData.name}
              onChange={handleChange}
              className="p-3 bg-blue-50 border outline-none focus-within:border-x-primary-200 rounded"
            />
          </div>

          <div className="grid gap-2">
            <p>Image</p>
            <div className="flex flex-col lg:flex-row items-center gap-3">
              <div className="border h-36 w-full lg:w-36 bg-blue-50 flex items-center justify-center">
                {!subCategoryData.image ? (
                  <p className="text-sm text-neutral-400">No Image</p>
                ) : (
                  <img
                    alt="subcategory"
                    src={subCategoryData.image}
                    className="w-full h-full object-scale-down"
                  />
                )}
              </div>

              <label htmlFor="uploadSubCategoryImage">
                <div
                  className={`${
                    !subCategoryData.name
                      ? "bg-gray-300"
                      : "border-x-primary-200 hover:bg-primary-100"
                  } px-4 py-2 rounded cursor-pointer border font-medium`}
                >
                  Upload Image
                </div>
                <input
                  type="file"
                  id="uploadSubCategoryImage"
                  className="hidden"
                  disabled={!subCategoryData.name}
                  onChange={handleUploadCategoryImage}
                />
              </label>
            </div>
          </div>
          <div className="grid gap-1"><label htmlFor="">Select Category</label>
          <div className="border focus-within:border-x-primary-200">
            {/**display value */}
            <div className="flex flex-wrap gap-2">
              {
              subCategoryData.category.map((cat,index)=>{
                  return(
                    <p className="bg-white shadow-md px-1 m-2 flex items-center gap-2" key={cat._id+"selectedValue"}>{cat.name}
                    <div className="hover:cursor-pointer" onClick={()=>handleRemoveCategorySelected(cat._id)}><IoCloseCircle className="hover:text-red-500" size={19}/></div>
                    </p>
                  )
              })
            }
            </div>
            
            {/*select value*/}
            <select className="w-full outline-none rounded p-2 border" onChange={(e)=>{
              const value=e.target.value
              const categoryDetails=allCategory.find(el => el._id ==value)
              
              setSubCategoryData((preve)=>{
                  return{
                    ...preve,
                    category :[...preve.category,categoryDetails]
                  }
              })
            }}>
                <option value="">Select Category</option>
                {
                  allCategory.map((cat,index)=>{
                    return(
                      <option value={cat._id} key={cat._id+"subCategory"}>{cat.name}</option>
                    )
                  })
                }
            </select>
          </div>
          </div>
          <button className={`px-4 py-1 border
              ${subCategoryData.name && subCategoryData.image && subCategoryData.category[0] ? "bg-primary-200" : "bg-gray-200"}
              font-semibold hover:bg-primary-100
            `}>
            Submit
          </button>
          
        </form>
      </motion.div>
    </section>
  );
};

export default EditSubCategory;
