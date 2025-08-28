import React from "react";
import Banner from "../components/Banner";
import AboutSection from "../components/AboutSection";
import FeaturesSection from "../components/FeaturesSection";
import Footer from "../components/Footer";
import "../styles/home.css";

const Home: React.FC = () => {
  return (
    <div>
      <Banner />
      <AboutSection />
      <FeaturesSection />
      <Footer />
    </div>
  );
};

export default Home;
