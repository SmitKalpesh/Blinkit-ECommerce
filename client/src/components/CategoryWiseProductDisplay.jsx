import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import SummaryApi from "../common/SummaryApi";
import Axios from "../utils/axios";
import CardLoading from "./CardLoading";
import CardProduct from "./CardProduct";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

const CategoryWiseProductDisplay = ({ id, name }) => {
  const [data, setdata] = useState([]);
  const [loading, setloading] = useState(false);
  const containerRef = useRef();

  const fetchCategoryWiseProduct = async () => {
    try {
      setloading(true);
      const response = await Axios({
        ...SummaryApi.getProductByCategory,
        data: {
          id: id,
        },
      });

      const { data: responsedata } = response;

      console.log(id, responsedata.data);

      if (responsedata.success) {
        setdata(responsedata.data);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setloading(false);
    }
  };
  useEffect(() => {
    fetchCategoryWiseProduct();
  }, []);

  const handleScrollRight = () => {
    containerRef.current.scrollLeft += 200;
    console.log("right clicked");
  };

  const handleScrollLeft = () => {
    containerRef.current.scrollRight -= 200;
    console.log("left clicked");
  };

  const loadingCardNmber = new Array(7).fill(null);
  return (
    <div>
      <div className="container mx-auto p-4 flex items-center justify-between gap-4">
        <h3 className="font-semibold text-lg md:text-xl">{name}</h3>
        <Link to={""} className="text-green-600 hover:text-green-400">
          See All
        </Link>
      </div>
      <div className="relative flex items-center">
        <div
          className="flex gap-4 md:gap-6 lg:gap-8 container mx-auto p-4 overflow-x-scroll scrollbar-none scroll-smooth"
          ref={containerRef}
        >
          {loading &&
            loadingCardNmber.map((_, index) => {
              return <CardLoading key={"CategoryWiseProduct" + index} />;
            })}

          {data.map((p, index) => {
            return (
              <CardProduct
                key={p._id + "CategoryWiseProduct" + index}
                data={p}
              />
            );
          })}
        </div>
        <div className="w-full absolute hidden lg:flex justify-between left-0 right-0 container mx-auto px-2">
          <button
            onClick={handleScrollLeft}
            className="z-10 relative bg-white shadow-lg p-2 rounded-full text-lg hover:bg-gray-100"
          >
            <FaAngleLeft />
          </button>
          <button
            onClick={handleScrollRight}
            className="z-10 relative bg-white shadow-lg p-2 rounded-full text-lg hover:bg-gray-100"
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryWiseProductDisplay;
