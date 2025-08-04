import React from "react";
import { motion } from "framer-motion";
import banner from "../assets/banner.jpg";
import bannermobile from "../assets/banner-mobile.jpg";
import { useSelector } from "react-redux";
import { validUrlConvert } from "../utils/validUrlConvert.js";
import { Link, useNavigate } from "react-router-dom";

import CategoryWiseProductDisplay from "../components/CategoryWiseProductDisplay.jsx";

const Home = () => {
  const loadingCategory = useSelector((state) => state.product.loadingCategory);

  const categoryData=useSelector(state=>state.product.allCategory)

  const SubCategoryData=useSelector(state=>state.product.allSubCategory)

  const navigate=useNavigate()


  const handleRedirectListPage=(id,cat)=>{
    

      const subCategory=SubCategoryData.find(sub=>{
         const filterData=sub.category.some(c=>{
          return c._id == id
         })

         return filterData?true:null
      })

      const url=`/${validUrlConvert(cat)}-${id}/${subCategory.name}-${subCategory._id}`

      navigate(url)
  }

  return (
    <motion.section className="bg-white" initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="container mx-auto rounded px-4"
      >
        <div
          className={`h-full w-full min-h-40 bg-blue-200 rounded ${
            !banner && "animate-pulse my-2"
          }`}
        >
          <img
            src={banner}
            className="h-full w-full hidden lg:block"
            alt="banner"
          ></img>
          <img
            src={bannermobile}
            className="h-full w-full lg:hidden"
            alt="banner"
          ></img>
        </div>
      </motion.div>
      <div className="container mx-auto px-4 my-2 grid grid-cols-4 md:grid-cols-8 lg:grid-cols-10 gap-2">
        {
          loadingCategory ?(
             new Array(12).fill(null).map((c, index) => {
          return (
            <div key={index+"subCategory"} className="bg-white rounded p-4 min-h-36 grid gap-2 shadow animate-pulse">
              <div className="bg-blue-100 min-h-20 rounded"></div>

            
                <div className="bg-blue-100 h-8 rounded"></div>
                
              </div>
      
          );
        })
          ):(
            categoryData.map((cat,index)=>{
              return (
            <div className="w-full h-full" onClick={()=>handleRedirectListPage(cat._id,cat.name) } key={cat._id+"displayCategory"}>
              <div >
                <img
                src={cat.image}
                className="w-full h-full object-scale-down"
                />
              </div>
            </div>

              )
            })
          )
       }
      </div>

      {/**dipslay category product */}
      {
        categoryData.map((c,index)=>{
          return(

            <CategoryWiseProductDisplay key={index} id={c._id} name={c.name}/>
          )
        })
      }
    </motion.section>
  );
};

export default Home;
