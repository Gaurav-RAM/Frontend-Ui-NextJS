import BrandSection from "./components/brandSaction";
import BussinessLanding from "./components/bussinesslanding";
import BusinessSolutions from "./components/bussinessSolution";
import FactSays from "./components/factsays";
import Feature from "./components/feature";
import Hero from "./components/hero";
import Project from "./components/project";
import Seo from "./components/seo";


export default function Home() {
  return (
    <div>
       <Hero/>
       <BrandSection/>
       <BusinessSolutions/>
       <BussinessLanding/>
       <Feature/>
       <Project />
       <Seo/>
       <FactSays/>
    </div>
  );                                          

}
