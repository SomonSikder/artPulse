import React from "react";
import Carousel from "../components/Carousel";
import ClientList from "../components/ClientList";
import Facts from "../components/Facts";
import Footer from "../components/Footer";
import InnerHeader from "../components/InnerHeader";
import ServiceList from "../components/ServiceList";

const Home = () => {
  return (
    <>
      <InnerHeader />
      <Carousel />
      <main id="main">
        <ServiceList />
        <ClientList />
        <Facts />
      </main>
      <Footer />
    </>
  );
};

export default Home;
