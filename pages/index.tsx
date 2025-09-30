import React from "react";
import Navigation from "@/components/Navigation";
import AboutMe from "@/components/AboutMe";
import stock from "@/public/stock.jpg";
import Projects from "@/components/Projects";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { text } from "stream/consumers";

export default function Home() {
  const personalInfo = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur id nibh ullamcorper, tincidunt cursus placerat. Etiam ultrices leo rhoncus massa congue rutrum. Aenean egestas lectus a sem sagittis pharetra maximus in nulla. Nulla hendrerit turpis ac tincidunt fermentum. Phasellus aliquet eros eget lacus porta bibendum.";
  return (
    <div>
      <Navigation />
      <AboutMe aboutMe={personalInfo} />
      <Projects />
      <ContactForm />
      <Footer />
    </div>
  );
}
