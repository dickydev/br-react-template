import React from "react";
import Navbar from "@components/Navbar";
import Card from "@components/Card";
import Footer from "@components/Footer";

const LandingPage: React.FC = () => {
  return (
    <>
      <Navbar />
      <Card title="Belajar" description="lorem ipsum" />
      <Card title="Makan" description="lorem ipsum" />
      <Footer />
    </>
  );
};

export default LandingPage;
