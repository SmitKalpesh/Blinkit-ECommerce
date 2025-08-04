import React, { useEffect, useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";
import uploadImage from "../utils/uploadImage";
import Loading from "../components/Loading";
import ViewImage from "../components/ViewImage";
import { AnimatePresence } from "framer-motion";
import { MdDelete } from "react-icons/md";
import { useSelector } from "react-redux";
import { IoMdCloseCircle } from "react-icons/io";
import AddField from "../components/AddField";
import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast";
import success from "../utils/SucessAlert";

const UploadProduct = () => {
  const [data, setdata] = useState({
    name: "",
    image: [],
    category: [],
    subCategory: [],
    unit: "",
    stock: "",
    price: "",
    discount: "",
    description: "",
    more_details: {},
  });

  const [viewImageUrl, setviewImageUrl] = useState("");
  const [imageloading, setimageloading] = useState(false);
  const allCategory = useSelector((state) => state.product.allCategory);
  const allSubCategory = useSelector((state) => state.product.allSubCategory);
  const [selectCategory, setselectCategory] = useState("");
  const [selectSubCategory, setselectSubCategory] = useState("");
  const [openaddfield, setopenaddfield] = useState(false);
  const [fieldName, setfieldName] = useState("");

  const handleChange = (e) => {
    const { name, description, value } = e.target;
    setdata((prev) => {
      return {
        ...prev,
        [name]: value,
        [description]: value,
      };
    });
  };

  const handleUploadImage = async (e) => {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    setimageloading(true);
    const response = await uploadImage(file);

    const { data: ImageResponse } = response;

    const imageUrl = ImageResponse.data.url;

    setdata((prev) => {
      return {
        ...prev,
        image: [...prev.image, imageUrl],
      };
    });
    setimageloading(false);
  };

  const handleDeleteImage = async (index) => {
    data.image.splice(index, 1);
    setdata((prev) => {
      return {
        ...prev,
      };
    });
    setselectCategory("");
  };

  const handleRemoveCategory = async (index) => {
    data.category.splice(index, 1);
    setdata((prev) => {
      return {
        ...prev,
      };
    });
  };
  const handleRemoveSubCategory = async (index) => {
    data.subCategory.splice(index, 1);
    setdata((prev) => {
      return {
        ...prev,
      };
    });
    setselectSubCategory("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios({
        ...SummaryApi.createProduct,
        data: data,
      });

      const { data: responseData } = response;

      if (responseData.success) {
        success(responseData.message);
        setdata({
          name: "",
          image: [],
          category: [],
          subCategory: [],
          unit: [],
          stock: "",
          price: "",
          discount: "",
          description: "",
          more_details: {},
        });
  
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleAddField = () => {
    setdata((prev) => {
      return {
        ...prev,
        more_details: {
          ...prev.more_details,
          [fieldName]: "",
        },
      };
    });
    setfieldName("");
    setopenaddfield(false);
  };

  return (
    <section>
      <div className="p-2 bg-white shadow-md flex items-center justify-between">
        <h2 className="font-semibold">Upload Product</h2>
      </div>
      <div className="grid p-3">
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-1">
            <label htmlFor="name" className="font-bold">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter Product Name"
              value={data.name}
              onChange={handleChange}
              name="name"
              id="name"
              required
              className="bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor="description" className="font-bold">
              Description
            </label>
            <textarea
              type="text"
              placeholder="Enter Description"
              value={data.description}
              onChange={handleChange}
              name="description"
              id="description"
              required
              className="bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded resize-none"
              rows={3}
            />
          </div>
          <div>
            <p className="font-bold">Image</p>
            <div>
              <label
                className="bg-blue-50 h-24 border rounded flex items-center justify-center cursor-pointer"
                htmlFor="image"
              >
                <div className="flex items-center justify-center flex-col">
                  {imageloading ? (
                    <Loading />
                  ) : (
                    <>
                      <FaCloudUploadAlt size={34} />
                      <p>Upload Image</p>
                    </>
                  )}
                </div>
                <input
                  type="file"
                  id="image"
                  hidden
                  onChange={handleUploadImage}
                  accept="image/#"
                ></input>
              </label>
              {/**display uploaded image */}
              <div className="flex flex-wrap gap-4">
                {data.image.map((image, index) => {
                  return (
                    <div
                      key={image + index}
                      className="h-20 w-20 mt-1 min-w-20 bg-ble-50 border relative group"
                    >
                      <img
                        src={image}
                        alt={image}
                        className="w-full h-full object-scale-down cursor-pointer"
                        onClick={() => setviewImageUrl(image)}
                      />
                      <div
                        onClick={() => handleDeleteImage(index)}
                        className="absolute top-0 right-0  text-black hover:text-red-500 hidden group-hover:block cursor-pointer"
                      >
                        <MdDelete />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="grid gap-2">
            <label htmlFor="category" className="font-bold">
              Category
            </label>
            <div>
              <select
                className="bg-blue-50 border w-full p-2 rounded outline-none"
                value={selectCategory}
                onChange={(e) => {
                  const value = e.target.value;
                  const category = allCategory.find((el) => el._id === value);
                  setdata((prev) => {
                    return {
                      ...prev,
                      category: [...prev.category, category],
                    };
                  });
                  setselectCategory("");
                }}
              >
                <option value={selectCategory}>Select Category</option>
                {allCategory.map((c, index) => {
                  return (
                    <option value={c._id} key={index}>
                      {c.name}
                    </option>
                  );
                })}
              </select>
              <div className="flex flex-wrap gap-3">
                {data.category.map((c, index) => {
                  return (
                    <div
                      key={c._id + index}
                      className="flex items-center gap-1 mt-2 text-sm bg-blue-50"
                    >
                      <p>{c.name}</p>
                      <div
                        className="hover:text-red-600 cursor-pointer"
                        onClick={() => handleRemoveCategory(index)}
                      >
                        <IoMdCloseCircle size={18} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="grid gap-2">
            <label htmlFor="category" className="font-bold">
              Sub Category
            </label>
            <div>
              <select
                className="bg-blue-50 border w-full p-2 rounded outline-none"
                value={selectSubCategory}
                onChange={(e) => {
                  const value = e.target.value;
                  const subCategory = allSubCategory.find(
                    (el) => el._id === value
                  );
                  setdata((prev) => {
                    return {
                      ...prev,
                      subCategory: [...prev.subCategory, subCategory],
                    };
                  });
                  setselectSubCategory("");
                }}
              >
                <option value={selectSubCategory}>Select Sub Category</option>
                {allSubCategory.map((c, index) => {
                  return (
                    <option value={c._id} key={index}>
                      {c.name}
                    </option>
                  );
                })}
              </select>
              <div className="flex flex-wrap gap-3">
                {data.subCategory.map((c, index) => {
                  return (
                    <div
                      key={c._id + index}
                      className="flex items-center gap-1 mt-2 text-sm bg-blue-50"
                    >
                      <p>{c.name}</p>
                      <div
                        className="hover:text-red-600 cursor-pointer"
                        onClick={() => handleRemoveSubCategory(index)}
                      >
                        <IoMdCloseCircle size={18} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="grid gap-1">
            <label htmlFor="unit" className="font-bold">
              Unit
            </label>
            <input
              type="text"
              placeholder="Enter Unit"
              value={data.unit}
              onChange={handleChange}
              name="unit"
              id="unit"
              required
              className="bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor="stock" className="font-bold">
              Stock
            </label>
            <input
              type="number"
              placeholder="Enter Stock"
              value={data.stock}
              onChange={handleChange}
              name="stock"
              id="stock"
              required
              className="bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor="price" className="font-bold">
              Price
            </label>
            <input
              type="number"
              placeholder="Enter Price"
              value={data.price}
              onChange={handleChange}
              name="price"
              id="price"
              required
              className="bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor="discount" className="font-bold">
              Discount
            </label>
            <input
              type="number"
              placeholder="Enter Discount"
              value={data.discount}
              onChange={handleChange}
              name="discount"
              id="discount"
              required
              className="bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded"
            />
          </div>
          {/**add more fields */}
          <div>
            {Object.keys(data.more_details).map((k, index) => {
              return (
                <div className="grid gap-1" key={index}>
                  <label htmlFor={k}>{k}</label>
                  <input
                    type="text"
                    onChange={(e) => {
                      const value = e.target.value;
                      setdata((prev) => {
                        return {
                          ...prev,
                          more_details: {
                            ...prev.more_details,
                            [k]: value,
                          },
                        };
                      });
                    }}
                    id={k}
                    value={data.more_details[k]}
                    className="bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded"
                  />
                </div>
              );
            })}
          </div>
          <div
            className=" bg-white hover:bg-primary-200 shadow-lg rounded font-semibold py-1 px-3 w-36 text-center border hover:border-primary-200 hover:cursor-pointer"
            onClick={() => setopenaddfield(true)}
          >
            Add Fields
          </div>
          <button className="bg-primary-100 font-semibold p-2 rounded  hover:border hover:border-primary-100 hover:bg-white hover:shadow-md">
            Submit
          </button>
        </form>
      </div>
      <AnimatePresence>
        {" "}
        {viewImageUrl && (
          <ViewImage url={viewImageUrl} close={() => setviewImageUrl("")} />
        )}
        {openaddfield && (
          <AddField
            close={() => setopenaddfield(false)}
            value={fieldName}
            onChange={(e) => setfieldName(e.target.value)}
            submit={handleAddField}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default UploadProduct;
