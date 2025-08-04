import React from "react";
import SummaryApi from "../common/SummaryApi";
import Axios from "../utils/axios";
import { useState } from "react";
import { useEffect } from "react";
import toast from "react-hot-toast";
import Loading from "../components/Loading";
import ProductCardAdmin from "../components/ProductCardAdmin";
import { IoIosSearch } from "react-icons/io";


const ProductAdmin = () => {
  const [productdata, setproductdata] = useState([]);

  const [page, setpage] = useState(1);

  const [loading, setloading] = useState(false);

  const [TotalPageCount, setTotalPageCount] = useState(1);

  const [search,setsearch]=useState("")

  const fetchProductData = async () => {
    try {
      setloading(true);

      const response = await Axios({
        ...SummaryApi.getProduct,
        data: {
          page,
          limit: 12,
          search
        },
      });

      const { data: responsendata } = response;

      if (responsendata.success) {
        
        setTotalPageCount(responsendata.totalNoPages);
        setproductdata(responsendata.data);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setloading(false);
    }
  };
  useEffect(() => {
    fetchProductData();
  }, [page]);

  const handleNext = () => {
    if (page !== totalNoPages) {
      setpage((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (page > 1) {
      setpage((prev) => prev - 1);
    }
  };

  const handleOnChange=(e)=>{
        const {value}= e.target
        setsearch(value)
        setpage(1)
  }

  useEffect(()=>{
    let flag=true
    const interval=setTimeout(()=>{
      if(flag){
        fetchProductData()
        flag=false
      }
    },500);
    return clearTimeout(interval)
   
  },[search])
  return (
    <section>
      <div className="p-2 bg-white shadow-md flex items-center justify-between gap-4">
      
          <h2 className="font-semibold">Products</h2>
          <div className="h-full min-w-26 w-full max-w-52 ml-auto bg-blue-50  px-4 flex items-center gap-3 py-2 border rounded focus-within:border-primary-200">
            <IoIosSearch size={25}/>
            <input type="text" placeholder="search product here..." className="h-full w-full py-2 outline-none bg-transparent" onChange={handleOnChange} value={search}/>
          </div>
       
      </div>
      {loading && <Loading />}
      <div className="p-4 bg-blue-50">
        <div className="min-h-[55vh]">

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 ">
          {productdata.map((p, index) => {
            return <ProductCardAdmin data={p} key={index} />;
          })}
        </div>

        </div>
        
        <div className="flex justify-between my-4">
          {page > 1 && (
            <button
              onClick={handlePrevious}
              className="border border-x-primary-100 px-4 py-1 hover:bg-primary-200"
            >
              Previous
            </button>
          )}

          <button disabled className="w-full bg-slat-200">
            {page}/{TotalPageCount}
          </button>
          <button
            onClick={handleNext}
            className="border border-x-primary-100 px-4 py-1 hover:bg-primary-200"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductAdmin;
