import Header from "./header";
import ContentSection1 from "./content-section-1";
import HomePageBG from "../assets/home-page-bg.png";
function SectionHome1() {
    return(
        <div className="section-one w-full show relative">
            <img src={HomePageBG} alt="Home-Page-BG" className="absolute left-0 top-0 w-full h-full -z-10"/>
            <Header/>
            <ContentSection1/>
        </div>
    )
}
export default SectionHome1;