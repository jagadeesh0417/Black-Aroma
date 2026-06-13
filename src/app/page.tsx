"use client";

import dynamic from "next/dynamic";

const Hero = dynamic(() => import("@/components/home/hero").then((m) => ({ default: m.Hero })));
const FeaturedProducts = dynamic(() => import("@/components/home/featured-products").then((m) => ({ default: m.FeaturedProducts })));
const AboutSection = dynamic(() => import("@/components/home/about-section").then((m) => ({ default: m.AboutSection })));
const Testimonials = dynamic(() => import("@/components/home/testimonials").then((m) => ({ default: m.Testimonials })));
const ContactSection = dynamic(() => import("@/components/home/contact-section").then((m) => ({ default: m.ContactSection })));

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <AboutSection />
      <Testimonials />
      <ContactSection />
    </>
  );
}
