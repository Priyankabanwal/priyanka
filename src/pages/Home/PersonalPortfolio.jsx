import React from "react";
import Layout from "../../layouts/Layout";
import BannerTwo from "../../components/Banner/BannerTwo";
import AboutAreaTwo from "../../components/About/AboutAreaTwo";
import CounterArea from "../../components/CounterArea/CounterArea";
import ServicesAreaTwo from "../../components/ServicesArea/ServicesAreaTwo";
import TestimonialAreaTwo from "../../components/Testimonial/TestimonialAreaTwo";
import ProjectAreaTwo from "../../components/Project/ProjectAreaTwo";

const PersonalPortfolio = () => {
  return (
    <Layout header={2} footer={2} className="black-background">
      <BannerTwo />
     
      <AboutAreaTwo />
      <CounterArea />
      <ServicesAreaTwo />
      <ProjectAreaTwo />
      <TestimonialAreaTwo />
    </Layout>
  );
};

export default PersonalPortfolio;
