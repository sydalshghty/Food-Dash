import { Link } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa";
import starImg from "../assets/Star1-icon.png";
import "../css/Best-Products.css";

function BestProducts() {
    const AllBestProducts = [
        {
            id: 1,
            img: "https://i.postimg.cc/Kv6m00Bd/best-Product1.png",
            title: "Indian Vegetable Pulao"
        },
        {
            id: 2,
            img: "https://i.postimg.cc/DZpTL67p/best-Product2.png",
            title: "Paneer Bhuna Masala"
        },
        {
            id: 3,
            img: "https://i.postimg.cc/SQ54KgTJ/best-Product3.png",
            title: "Vermicelli Upma"
        }
    ]
    return(
        <div className="best-products w-full h-full">
            <div className="container w-full h-full">
                <div className="all-best-products w-full flex justify-between pt-16 pb-24 items-center text-center gap-5">
                    {AllBestProducts.map((product,index) => {
                        return(
                            <div className="col-product" key={product.id}>
                                <div className="col-image">
                                    <img src={product.img} alt="" className="img-product"/>
                                </div>
                                <div className="information-product w-full flex flex-col justify-center items-center">
                                    <h3 className="title-product text-graycolor text-2xl font-semibold mb-3">{product.title}</h3>
                                    <div className="col-order flex items-center gap-1">
                                        <Link to={"#order"} className="text-2xl font-semibold text-primarycolor order-now">Order Now</Link>
                                        <FaAngleRight className="text-2xl font-medium text-primarycolor cursor-pointer right-icon"/>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
            <div className="content-Rajasthan w-full h-24 bg-gray1 flex justify-between items-center">
                <div className="col flex gap-6 items-center">
                    <img src={starImg} alt="star-img" />
                    <h2 className="text-2xl font-medium text-blackColor">Rajasthan</h2>
                </div>
                <div className="col flex gap-6 items-center">
                    <img src={starImg} alt="star-img" />
                    <h2 className="text-2xl font-medium text-blackColor">South Indian</h2>
                </div>
                <div className="col flex gap-6 items-center">
                    <img src={starImg} alt="star-img" />
                    <h2 className="text-2xl font-medium text-blackColor">Gujarat</h2>
                </div>
                <div className="col flex gap-6 items-center">
                    <img src={starImg} alt="star-img" />
                    <h2 className="text-2xl font-medium text-blackColor">Maharashtra</h2>
                </div>
            </div>
        </div>
    )
}
export default BestProducts;