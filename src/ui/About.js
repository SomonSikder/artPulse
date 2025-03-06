import AOS from "aos";
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "../../node_modules/aos/dist/aos.css";
import Footer from "../components/Footer";
import InnerHeader from "../components/InnerHeader";
import InnerHeaderBanner from "../components/InnerHeaderBanner";
import about_img from "../img/about-banner.webp";
import abtHeader from "../img/about-header.jpg";
import manag_photo1 from "../img/team/Padmakumar.png";
import manag_photo2 from "../img/team/Sundaramoorthy.png";

const About = () => {
  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);

  return (
    <>
      <InnerHeader />
      <InnerHeaderBanner name={"About Us"} img={abtHeader} />

      <main id="main">
        <section id="about" className="about">
          <div className="container" data-aos="fade-up">
            <div className="section-header">
              <h2>ArtPulse – Where Creativity Finds Its Rhythm</h2>
            </div>
            <div className="row gy-4 align-items-center" data-aos="fade-up">
              <div className="col-lg-6">
                <img
                  src={about_img}
                  className="img-fluid"
                  alt="Helping Clients achieve their Vision"
                  title="Helping Clients achieve their Vision"
                />
              </div>
              <div className="col-lg-6">
                Welcome to ArtPulse, where creativity meets passion, and every
                stroke of the brush tells a story. We believe that art is more
                than just decoration—it’s a form of expression, a source of
                inspiration, and a way to bring life to any space. Our mission
                is to connect art lovers with unique, handcrafted pieces that
                reflect individuality and emotion. At ArtPulse, we specialize in
                original artwork, custom commissions, and exclusive collections
                that cater to collectors, interior designers, businesses, and
                anyone who appreciates fine art. Each piece is carefully crafted
                using high-quality materials, ensuring lasting beauty and
                authenticity. We are committed to sustainability, using
                eco-friendly supplies and ethical practices to create art that
                not only looks good but feels good too. Through our online
                store, social media platforms, and partnerships with galleries
                and exhibitions, we make discovering and owning original art
                more accessible than ever. Whether you're looking for a bold
                centerpiece, a thoughtful gift, or a personalized masterpiece,
                ArtPulse brings art straight from the heart to your home. Join
                us in celebrating creativity, individuality, and the pulse of
                art that connects us all.
              </div>
            </div>
          </div>
        </section>

        <div
          id="vision"
          className="vision aos-init"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="container">
            <div className="row gy-4">
              <div className="col-lg-4 aos-init">
                <div className="card-item">
                  <div className="row">
                    <div className="col-xl-12">
                      <div className="card-body">
                        <h4 className="card-title"> Vision</h4>
                        <p>
                          To become the world’s leading provider of original
                          artwork, creating exceptional value for art lovers,
                          collectors, and stakeholders while inspiring
                          creativity and appreciation for artistic expression.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 aos-init">
                <div className="card-item">
                  <div className="row">
                    <div className="col-xl-12">
                      <div className="card-body">
                        <h4 className="card-title"> Mission</h4>
                        <p>
                          To anticipate the needs of art enthusiasts and deliver
                          unique, high-quality, and meaningful artwork that
                          enriches spaces and lives, offering exceptional value
                          for money.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="col-lg-4 aos-init"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="card-item">
                  <div className="row">
                    <div className="col-xl-12">
                      <div className="card-body">
                        <h4 className="card-title">Our Values</h4>
                        <p>
                          {" "}
                          Our business is driven by creativity, passion, and a
                          deep commitment to artistic excellence. We value
                          authenticity, originality, and customer satisfaction,
                          ensuring that each piece is crafted with care and
                          purpose. We embrace diversity and collaboration,
                          respecting the contributions of fellow artists,
                          customers, and partners. Sustainability and ethical
                          practices guide our choices, promoting eco-friendly
                          materials and fair trade principles. Through
                          innovation and engagement, we strive to make art
                          accessible and inspiring for all.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section
          id="management"
          className="management light-bg aos-init"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="container">
            <div className="section-header">
              <h2>Our Team</h2>
              <p>
                Leveraging their passion for creativity and artistic excellence,
                our leadership team is dedicated to crafting unique,
                high-quality artwork and delivering exceptional value to
                customers. With expertise in fine arts, marketing, and business
                development, we strive to make art accessible, inspiring, and
                meaningful for collectors, enthusiasts, and interior designers
                worldwide.
              </p>
            </div>
            <div className="row member d-flex align-items-center ">
              <div className="col-md-2">
                <div className="pic">
                  <img src={manag_photo1} className="img-fluid" alt="" />
                </div>
              </div>
              <div className="col-md-10">
                <div className="member-info">
                  <h4>T.Padmakumar</h4>
                  <span>Founder & Lead Artist</span>
                  <p>
                    T.Padmakumar is a visionary artist with [X] years of
                    experience in fine arts, specializing in [mention key
                    artistic styles or mediums]. With a deep passion for
                    creativity and innovation, [Your Name] has successfully
                    exhibited artworks in galleries, online platforms, and
                    commissioned projects. Their expertise includes painting,
                    sculpture, digital art, and mixed media, ensuring every
                    piece tells a unique story.
                  </p>
                  <div className="social">
                    <Link to="/">
                      <i className="bi bi-twitter"></i>
                    </Link>
                    <Link to="/">
                      {" "}
                      <i className="bi bi-linkedin"></i>{" "}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="row member d-flex align-items-center mt-4">
              <div className="col-md-2">
                <div className="pic">
                  <img src={manag_photo2} className="img-fluid" alt="" />
                </div>
              </div>
              <div className="col-md-10">
                <div className="member-info">
                  <h4>V.Sundaramoorthy </h4>
                  <span>Co-Founder & Business Strategist</span>
                  <p>
                    V.Sundaramoorthy Sundar brings extensive experience in
                    marketing, sales, and brand development. With a strong
                    background in [mention business expertise], they focus on
                    expanding the business, fostering collaborations, and making
                    original artwork more accessible to global audiences. Their
                    strategic insights help drive customer engagement,
                    e-commerce growth, and innovative art marketing strategies.{" "}
                  </p>

                  <div className="social">
                    <Link to="/">
                      <i className="bi bi-twitter"></i>
                    </Link>
                    <Link to="https://www.linkedin.com/in/sundaramoorthy-velayutham-92697aa/">
                      {" "}
                      <i className="bi bi-linkedin" target="_blank"></i>{" "}
                    </Link>
                  </div>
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

export default About;
