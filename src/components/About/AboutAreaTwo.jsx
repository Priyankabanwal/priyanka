import React from "react";
import { Link } from "react-router-dom";
import { useParallax } from "react-scroll-parallax";

const AboutAreaTwo = () => {
  const parallax = useParallax({
    translateY: [-24, 24],
    rootMargin: 0,
  });

  return (
    <section className="about-area-two" id="about">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 order-0 order-lg-2">
            <div className="about-img-two text-center">
              <img src="/img/images/h2_about_img.png" alt="" />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-content-two">
              <div className="section-title white-title title-style-two mb-30">
                <span className="sub-title">I'm a Shopify Developer</span>
                <h2 className="title">
                I Build High-Converting Shopify Stores That Drive Growth
              </h2>
              </div>
              <p>
              Hello! I'm a Shopify Developer with 6+ years of experience building, customizing, and optimizing e-commerce stores, with a strong focus on D2C brands.

I specialize in Shopify theme development, Liquid, JavaScript, custom functionality, UI/UX improvements, and third-party API integrations. From building Shopify stores from scratch to enhancing existing storefronts, I create seamless, responsive, and user-friendly shopping experiences.

I don't just build Shopify websites — I focus on creating stores that look great, perform smoothly, and turn visitors into customers.

Whether you need a custom Shopify store, advanced theme customization, new features, or conversion-focused improvements, I'm here to bring your ideas to life.
              </p>
              <Link to="https://wa.me/919991307653">
                <span className="arrow">
                  <img src="/img/icon/right_arrow.svg" alt="" />
                </span>
                <span className="text">Available jobs</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="about-shape-wrap">
        <img
          src="/img/images/h2_about_shape01.png"
          alt=""
          className="shape-one"
          ref={parallax.ref}
        />
        <img
          src="/img/images/h2_about_shape02.png"
          alt=""
          className="shape-two"
        />
        <img
          src="/img/images/h2_about_shape03.png"
          alt=""
          className="shape-three"
        />
      </div>
    </section>
  );
};

export default AboutAreaTwo;
