import foodImg from "../assets/Food.png";
import "../css/content-section-1.css";
function ContentSection1(){
    return(
        <div className="content-section-1 w-full h-full">
            <div className="container w-full h-full flex justify-between">
                <div className="content-text mt-12">
                    <div className="col-text mb-10">
                        <div className="text-5xl font-extrabold mb-5">
                            <span className="text-primarycolor">Quick</span> and <span className="text-primarycolor">Tasty</span>
                        </div>
                        <div className="text-5xl font-extrabold mb-5">
                            <span className="text-primarycolor">Food Delivered</span> with <span className="text-primarycolor">a</span>
                        </div>
                        <div className="text-5xl font-extrabold mb-5">
                            <span className="text-primarycolor">Dash of</span> Speed
                        </div>
                    </div>
                    <div className="btn-col flex flex-col">
                        <button className="w-60 h-12 rounded-full mb-7 text-lg font-medium cursor-pointer">Order Now</button>
                        <button className="w-60 h-12 rounded-full mb-7 text-lg font-medium cursor-pointer">Track Order</button>
                    </div>
                </div>
                <div className="col-img">
                    <img src={foodImg} alt="food-img" />
                </div>
            </div>
        </div>
    )
}
export default ContentSection1;