import React, { useState } from "react";
import ModalVideo from "react-modal-video";
import { Link } from "react-router-dom";
import "../../node_modules/react-modal-video/css/modal-video.css";
import heroImg1 from "../img/Custom Commissions.webp";
import heroImg2 from "../img/Original Artwork.webp";
import heroImg4 from "../img/Workshops & Events.webp";
import heroImg3 from "../img/about-banner.webp";
import shapeImg from "../img/img-wave2.png";

const Carousel = () => {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <section id="hero" className="hero d-flex">
        <img className="shape" src={shapeImg} alt="#" />
        <div className="container">
          <div
            className="row align-items-center"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="col-lg-7 col-md-12 col-12">
              <h2 data-aos="fade-up">
                Where Creativity Meets Canvas – Original Art, Uniquely Yours.
              </h2>
              <blockquote data-aos="fade-up" data-aos-delay="100">
                <p>
                  At ArtPulse, every piece is more than just art—it’s a
                  heartbeat of passion, creativity, and originality. We bring
                  you handcrafted, one-of-a-kind artworks that transform spaces
                  and tell unique stories. Whether you're an art collector, an
                  interior designer, or someone looking for the perfect
                  statement piece, our collection is designed to inspire.
                  Explore our world of colors, textures, and imagination, and
                  let art speak to your soul.
                </p>
              </blockquote>
              <div className="d-flex align-items-center">
                <Link to="/about" className="btn-get-started">
                  Read More
                </Link>
                <ModalVideo
                  channel="youtube"
                  autoplay="true"
                  isOpen={isOpen}
                  videoId="yqWX86uT5jM"
                  onClose={() => setOpen(false)}
                />
                <span
                  className="btn-watch-video d-flex align-items-center pointer"
                  onClick={() => setOpen(true)}
                >
                  {" "}
                  <i className="bi bi-play-circle-fill"></i>
                  <span>Watch Intro</span>
                </span>
              </div>
            </div>
            <div className="col-lg-5 col-md-12 col-12">
              <div className="header-image ">
                <div
                  id="carouselExampleFade"
                  className="carousel slide carousel-fade"
                  data-bs-ride="carousel"
                >
                  <div className="carousel-indicators">
                    <button
                      type="button"
                      data-bs-target="#carouselExampleFade"
                      data-bs-slide-to="0"
                      className="active"
                      aria-current="true"
                      aria-label="Slide 1"
                    ></button>
                    <button
                      type="button"
                      data-bs-target="#carouselExampleFade"
                      data-bs-slide-to="1"
                      aria-label="Slide 2"
                    ></button>
                    <button
                      type="button"
                      data-bs-target="#carouselExampleFade"
                      data-bs-slide-to="2"
                      aria-label="Slide 3"
                    ></button>
                    <button
                      type="button"
                      data-bs-target="#carouselExampleFade"
                      data-bs-slide-to="3"
                      aria-label="Slide 3"
                    ></button>
                  </div>
                  <div className="carousel-inner">
                    <div className="carousel-item active">
                      <img src={heroImg1} className="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                      <img src={heroImg2} className="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                      <img src={heroImg3} className="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                      <img src={heroImg4} className="d-block w-100" alt="..." />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Carousel;
