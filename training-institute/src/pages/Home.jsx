import Hero from "../components/hero/Hero";
import Counter from "../components/counter/Counter";
import CompanyLogos from "../components/CompanyLogos/CompanyLogos"; 
import CareerFinder from "../components/CareerFinder/CareerFinder";
import PayAfterPlacement from "../components/PayAfterPlacement/PayAfterPlacement";
import PopularCourses from "../components/PopularCourses/PopularCourses";   
import PlacementStats from "../components/PlacementStats/PlacementStats";
import RecentPlacements from "../components/RecentPlacements/RecentPlacements";
import FAQ from "../components/FAQ/FAQ";
import Scholarship from "../components/Scholarship/Scholarship";
import GalleryPreview from "../components/GalleryPreview/GalleryPreview";    
import CEOSection from "../components/CEOSection/CEOSection";

function Home() {
  return (
    <>
    

      <Hero />


      {/* Hero Section */}
        <Counter />  
        <CareerFinder /> 
        <CompanyLogos />
        <GalleryPreview />
        <PayAfterPlacement />
        <PopularCourses />
        <PlacementStats />
        <RecentPlacements /> 
         <Scholarship />  
          <CEOSection />  
          <FAQ />
    
    </>
  );
}

export default Home;