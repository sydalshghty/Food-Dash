import "../css/header.css";
import FoodLogo from "../assets/Food-logo.svg";
import { GoSearch } from "react-icons/go";
import { LuShoppingCart } from "react-icons/lu";
import { FaBars } from "react-icons/fa6";
import { FaXmark } from "react-icons/fa6";
import NavbarMobile from "./navbar-mobile";
import "../css/navbar-mobile.css";
import { useState } from "react";

function Header(){
    const [showNav,setShowNav] = useState(true);
    return(
        <>
        <div className="header-departament w-full">
            <div className="container w-full h-full flex justify-between items-center pt-8 pb-8">
                <div className="col-logo">
                    <img src={FoodLogo} alt="Food-Dash" />
                </div>
                <ul className="flex gap-10">
                    <li>
                        <a href="#" className="active text-xl text-linkColor font-semibold hover:text-primarycolor">Home</a>
                    </li>
                    <li>
                        <a href="#" className="font-semibold text-linkColor text-xl hover:text-primarycolor">Menu</a>
                    </li>
                    <li>
                        <a href="#" className="font-semibold text-xl text-linkColor hover:text-primarycolor">Offers</a>
                    </li>
                    <li>
                        <a href="#" className="font-semibold text-linkColor text-xl hover:text-primarycolor">Service</a>
                    </li>
                    <li>
                        <a href="#" className="font-semibold text-linkColor text-xl hover:text-primarycolor">About Us</a>
                    </li>
                </ul>
                <div className="col-search-cart flex gap-5">
                    <div className="col-search w-12 h-12 bg-primarycolor flex justify-center items-center rounded-full cursor-pointer">
                        <GoSearch className="search-icon text-xl text-white"/>
                    </div>
                    <div className="col-cart w-12 h-12 bg-primarycolor flex justify-center items-center rounded-full cursor-pointer">
                        <LuShoppingCart className="cart-icon text-xl text-white"/>
                    </div>
                    <div className="col-bars w-12 h-12 bg-primarycolor flex justify-center items-center rounded-full cursor-pointer opacity-0">
                        {showNav ? 
                            <FaBars className="bars-icon text-xl text-white" onClick={ () => {
                                setShowNav(false);
                            }}/>
                            :
                            <FaXmark className="bars-icon text-xl text-white" onClick={ () => {
                                setShowNav(true);
                            }}/>
                        }
                    </div>
                </div>
            </div>
        </div>
        <div className={`contentNavbar ${showNav ? "" : "show"}`}>
            <NavbarMobile/>
        </div>
        </>
    )
}
export default Header;