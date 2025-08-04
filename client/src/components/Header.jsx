import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import Search from "./Search";
import { FaRegCircleUser } from "react-icons/fa6";
import useMobile from "../hooks/useMobile";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { useSelector } from "react-redux";
import { VscTriangleDown } from "react-icons/vsc";
import { VscTriangleUp } from "react-icons/vsc";
import { useState } from "react";
import UserMenu from "./UserMenu";

const Header = () => {
  const [isMobile] = useMobile();
  const location = useLocation();

  const isSearchPage = location.pathname === "/search";
  const navigate = useNavigate();
  const user = useSelector((state) => state?.user);
  const [openUserMenu, setOpenUserMenu] = useState(false);

 


  const redirectToLoginPage = () => {
    navigate("/login");
  }; 

  const handleCloseUserMenu=()=>{
    setOpenUserMenu(false)
  }

  const handleMobileUser=()=>{
          if(!user._id){
            navigate("/login")
            return
          }
           navigate("/user");
  }




  return (
    <header className="h-24 lg:h-20 lg:shadow-md sticky top-0 flex flex-col justify-center gap-1 bg-white z-40">
      {!(isSearchPage && isMobile) && (
        <div className="container mx-auto flex items-center px-2 justify-between">
          {/*logo*/}

          <div className="h-full">
            <Link to={"/"} className="h-full flex justify-center items-center">
              <img
                src={logo}
                width={170}
                height={60}
                alt="logo"
                className="hidden lg:block"
              />
              <img
                src={logo}
                width={120}
                height={60}
                alt="logo"
                className="lg:hidden"
              />
            </Link>
          </div>

          {/*search*/}
          <div className="hidden lg:block">
            <Search />
          </div>

          {/*Login and My Cart */}
          <div className="">
            {/*user icon display in only mobile version*/}
            <button className="text-neutral-600 lg:hidden" onClick={handleMobileUser}>
              <FaRegCircleUser size={26} />
            </button>

            {/*desktop*/}
            <div className="hidden lg:flex items-center gap-10">
              {user?._id ? (
                <div className="relative">
                  <div  onClick={()=>setOpenUserMenu(prev=>!prev)}className="select-none flex items-center gap-1 cursor-pointer">
                    <p>Account</p>
                    {
                      openUserMenu?(

                          <VscTriangleUp size={20}/>
                      ):(
                         <VscTriangleDown size={20}/>
                      )
                    }
                    {
                      openUserMenu && (
                    <div className="absolute right-0 top-12">
                    <div className="bg-white rounded p-4 min-w-52">

                    <UserMenu close={handleCloseUserMenu}/>
                    </div>
                  </div>
                      )
                    }
                   
                  
                  </div>

                 
                </div>
              ) : (
                <button onClick={redirectToLoginPage} className="text-lg px-2 ">
                  Login
                </button>
              )}

              <button className="flex items-center gap-2 bg-green-800 hover:bg-green-700 px-3 py-3 rounded-xl text-white font-semi-bold">
                <div className="animate-bounce">
                  {/*add to cart icon*/}
                  <HiOutlineShoppingCart size={28} />
                </div>

                <div className="font-semibold">
                  <p>My Cart</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-2 lg:hidden">
        <Search />
      </div>
    </header>
  );
};

export default Header;
