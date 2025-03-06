import React from "react";
import { Link } from "react-router-dom";

const ServiceList = () => {
  return (
    <>
      <section id="services-list" className="services-list">
        <div className="container" data-aos="fade-up">
          <div className="section-header">
            <h2>What we do? </h2>
            <p>
              we create unique, handcrafted original artwork using high-quality,
              eco-friendly materials. From personalized commissions to
              ready-made pieces, we cater to art collectors, homeowners, and
              businesses. Our art is available online through our website and
              marketplaces like Etsy, as well as in galleries and at pop-up
              events. We’re passionate about connecting with our customers,
              offering engaging experiences, and delivering beautiful,
              sustainable art to inspire every space.
            </p>
          </div>
          <div className="row gy-5">
            <div
              className="col-lg-6 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i className="bi bi-book" style={{ color: "#f57813" }}></i>
                </div>
                <div>
                  <h4 className="title">
                    <Link to="/ervices" className="stretched-link">
                      Original Artwork{" "}
                    </Link>
                  </h4>
                  <p className="description">
                    Discover a collection of unique, handcrafted artworks that
                    bring creativity and emotion to life. Each piece is
                    thoughtfully designed to inspire and captivate.
                  </p>
                  <Link to="/services" className="btn-get-started">
                    Read More
                  </Link>
                </div>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-collection-play"
                    style={{ color: "#15a04a" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <Link to="/services" className="stretched-link">
                      Workshops & Events
                    </Link>
                  </h4>
                  <p className="description">
                    Engage in hands-on learning experiences with our curated
                    workshops and art events. Perfect for beginners and seasoned
                    artists alike, our sessions foster creativity and skill
                    development.
                  </p>
                  <Link to="/services" className="btn-get-started">
                    Read More
                  </Link>
                </div>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-controller"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <Link to="/services" className="stretched-link">
                      Custom Commissions{" "}
                    </Link>
                  </h4>
                  <p className="description">
                    Turn your vision into reality with personalized commissioned
                    artworks. Whether it's a portrait, abstract piece, or
                    something entirely unique, we bring your ideas to life with
                    artistic excellence. 🖼
                  </p>
                  <Link to="/services" className="btn-get-started">
                    Read More
                  </Link>
                </div>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-universal-access-circle"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <Link to="/services" className="stretched-link">
                      Limited Edition Prints{" "}
                    </Link>
                  </h4>
                  <p className="description">
                    Own exclusive, high-quality limited edition prints of
                    original works. Each print is carefully crafted, signed, and
                    numbered, making it a valuable addition to any collection.
                  </p>
                  <Link to="/services" className="btn-get-started">
                    Read More
                  </Link>
                </div>
                <div>
                  <h4 className="title">
                    <Link to="/services" className="stretched-link">
                      Art Consulting{" "}
                    </Link>
                  </h4>
                  <p className="description">
                    Need expert advice on selecting, curating, or displaying
                    art? Our consulting services help individuals, businesses,
                    and collectors find the perfect art pieces to suit their
                    space and aesthetic.
                  </p>
                  <Link to="/services" className="btn-get-started">
                    Read More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceList;
