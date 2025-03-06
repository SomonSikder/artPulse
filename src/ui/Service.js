import React from "react";
import Prints from "../img/about-banner.webp";
import Custom from "../img/Custom Commissions.webp";
import Artwork from "../img/Original Artwork.webp";
import event from "../img/Workshops & Events.webp";

import Footer from "../components/Footer";
import InnerHeader from "../components/InnerHeader";
import InnerHeaderBanner from "../components/InnerHeaderBanner";
import serviceHeader from "../img/services-header.jpg";

const Service = () => {
  return (
    <>
      <InnerHeader />
      <InnerHeaderBanner name={"Services"} img={serviceHeader} />

      <main id="main">
        <section id="services-list" className="services-list">
          <div className="container" data-aos="fade-up">
            <div className="section-header">
              <h2>
                We are <span style={{ color: "#155bd5" }}> ArtPulse, </span>{" "}
                Bringing Creativity to Life – Unique Art, Engaging Workshops,
                and Personalized Masterpieces.
              </h2>
            </div>

            <div
              className="row gy-5 pt-5 align-items-center"
              id="Educational-content"
            >
              <div
                className="col-lg-5 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img
                  src={Artwork}
                  className="img-fluid"
                  alt=""
                  title="Original Artwork"
                />
              </div>

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-easel-fill"
                    style={{ color: "#f57813" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Original Artwork </h4>
                  <p className="description">
                    Discover a collection of unique, handcrafted artworks that
                    bring creativity and emotion to life. Each piece is
                    thoughtfully designed to inspire and captivate.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services-list light-bg" id="Entertainment-content">
          <div className="container" data-aos="fade-up">
            <div className="row gy-5 align-items-center ">
              <div
                className="col-lg-7 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-person-raised-hand"
                    style={{ color: "#15a04a" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Workshops & Events </h4>
                  <p className="description">
                    Engage in hands-on learning experiences with our curated
                    workshops and art events. Perfect for beginners and seasoned
                    artists alike, our sessions foster creativity and skill
                    development.
                  </p>
                </div>
              </div>

              <div
                className="col-lg-5 col-md-6 service-item order-first order-sm-last"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={event} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section className="services-list ">
          <div className="container" id="Games">
            <div className="row gy-5  align-items-center">
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={Custom} className="img-fluid" alt="" />
              </div>

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-brush-fill"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Custom Commissions </h4>
                  <p className="description">
                    Turn your vision into reality with personalized commissioned
                    artworks. Whether it's a portrait, abstract piece, or
                    something entirely unique, we bring your ideas to life with
                    artistic excellence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services-list light-bg" id="Sports">
          <div className="container">
            <div className="row gy-5 align-items-center">
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i className="bi bi-printer" style={{ color: "#1335f5" }}></i>
                </div>
                <div>
                  <h4 className="title"> Limited Edition Prints </h4>
                  <p className="description">
                    Own exclusive, high-quality limited edition prints of
                    original works. Each print is carefully crafted, signed, and
                    numbered, making it a valuable addition to any collection.
                  </p>
                </div>
              </div>

              <div
                className="col-lg-5 col-md-6 service-item order-first order-sm-last"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={Prints} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section className="services-list ">
          <div className="container" id="Games">
            <div className="row gy-5  align-items-center">
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={Custom} className="img-fluid" alt="" />
              </div>

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-person-raised-hand"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Art Consulting </h4>
                  <p className="description">
                    Need expert advice on selecting, curating, or displaying
                    art? Our consulting services help individuals, businesses,
                    and collectors find the perfect art pieces to suit their
                    space and aesthetic.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Service;
