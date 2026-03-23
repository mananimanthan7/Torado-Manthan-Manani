import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import ErrorPage from "./Pages/404";
import TermsCondition from "./Pages/Terms&Condition";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import Quote from "./Pages/Quote";
import Layout from "./Layout/Layout";
import TrackingShipment from "./Pages/TrackingShipment";
import Testinomial from "./Pages/Testinomial";
import Contact from "./Pages/Contact";
import FAQs from "./Pages/FAQs";
import ScrollToTop from "./Components/ScrollToTop";
import About from "./Pages/About";
import OurBlog from "./Pages/OurBlog";
import OurDetails from "./Pages/OurDetails";
import OurService from "./Pages/OurService";
import OurServiceDetails from "./Pages/OurServiceDetails";
import OurProjects from "./Pages/OurProjects";
import ProjectDetails from "./Pages/ProjectDetails";
import Home2 from "./Pages/Home2";
import Home3 from "./Pages/Home3";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home2" element={<Home2 />} />
          <Route path="/home3" element={<Home3 />} />
          <Route path="/terms-conditions" element={<TermsCondition />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/get-quote" element={<Quote />} />
          <Route path="/tracking-shipment" element={<TrackingShipment />} />
          <Route path="/testinomial" element={<Testinomial />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="*" element={<ErrorPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/our-blog" element={<OurBlog />} />
          <Route path="/our-details" element={<OurDetails />} />
          <Route path="/our-service" element={<OurService />} />
          <Route path="/our-service-details" element={<OurServiceDetails />} />
          <Route path="/our-projects" element={<OurProjects />} />
          <Route path="/project-details" element={<ProjectDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
