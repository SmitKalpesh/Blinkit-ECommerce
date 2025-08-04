import React, { useEffect, useState } from "react";
import UploadCategoryModel from "../components/UploadCategoryModel";
import Loading from "../components/Loading";
import NoData from "../components/NoData";
import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import EditCategory from "../components/EditCategory";
import ConfirmBox from "../components/ConfirmBox";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { motion,AnimatePresence } from "framer-motion";

const CategoryPage = () => {
  const [openUploadCategory, setopenUploadCategory] = useState(false);

  const [loading, setLoading] = useState(false);

  const [categorydata, setCategoryData] = useState([]);

  const [openEdit, setOpenEdit] = useState(false);

  const [editdata, seteditdata] = useState({
    name: "",
    image: "",
  });

  const [openConfirmBox, setopenConfimBox] = useState(false);

  const [deleteCategory, setDeleteCategory] = useState({
    _id: "",
  });

  // const allCategory = useSelector((state) => state.product.allCategory);

  // useEffect(() => {
  //   setCategoryData(allCategory);
  // }, [allCategory]);

  const fetchCategory = async () => {
    try {
      setLoading(true);
      const response = await Axios({
        ...SummaryApi.getCategory,
      });
      const { data: responseData } = response;

      if (responseData.success) {
        setCategoryData(responseData.data);
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  const handleDeleteCategory = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.deleteCategory,
        data: deleteCategory,
      },300);

      const { data: responseData } = response;

      if (responseData.success) {
        toast.success(responseData.message);
        fetchCategory();
        setopenConfimBox(false);
      }
    } catch (error) {
      toast.error("Error");
    }
  };

  return (
    <section>
      <div className="p-2 bg-white shadow-md flex items-center justify-between">
        <h2 className="font-semibold">Category</h2>
        <button
          onClick={() => {
            setopenUploadCategory(true);
          }}
          className="text-sm border border-primary-200 hover:bg-primary-200 px-2 py-1 rounded"
        >
          Add Category
        </button>
      </div>
      {!categorydata[0] && !loading && <NoData />}
      <div className="p-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
         <AnimatePresence>
        {categorydata.map((category) => {
          return (
         
            <motion.div
              key={category._id}
              className="w-32 h-56 rounded shadow-md"
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.1}}
                    transition={{ duration: 0.3 }}

            >
              <img
                alt={category.name}
                src={category.image}
                className="w-full object-scale-down"
              ></img>
              <div className=" items-center h-9 flex gap-2">
                <button
                  onClick={() => {
                    setOpenEdit(true);
                    seteditdata(category);
                  }}
                  className="flex-1 bg-green-100 hover:bg-green-200 text-green-600 font-medium py-1 rounded "
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    setopenConfimBox(true);
                    setDeleteCategory(category);
                  }}
                  className="flex-1 bg-red-100 hover:bg-red-200 text-red-600 font-medium py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </motion.div>
           
          );
  
        })}

          </AnimatePresence>
      </div>
      {loading && <Loading />}
      {openUploadCategory && (
        <UploadCategoryModel
          fetchData={fetchCategory}
          close={() => {
            setopenUploadCategory(false);
          }}
        />
      )}

      {openEdit && (
        <EditCategory
          data={editdata}
          close={() => setOpenEdit(false)}
          fetchData={fetchCategory}
        />
      )}

      {openConfirmBox && (
        <ConfirmBox
          close={() => setopenConfimBox(false)}
          cancel={() => setopenConfimBox(false)}
          confirm={handleDeleteCategory}
        />
      )}
    </section>
  );
};

export default CategoryPage;
