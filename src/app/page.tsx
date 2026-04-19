"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Award, Facebook, Instagram, Leaf, MapPin, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="large"
        background="fluid"
        cardStyle="gradient-radial"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Categories",
          id: "#products",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Reviews",
          id: "#testimonials",
        },
      ]}
      brandName="Shraddha Nursery"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      title="Healthy Plants. Honest Prices. Trusted Local Nursery."
      description="Bring nature home with our wide variety of indoor and outdoor plants, backed by expert guidance from your trusted Airoli nursery."
      buttons={[
        {
          text: "Call Now",
          href: "tel:+919876543210",
        },
        {
          text: "WhatsApp Inquiry",
          href: "https://wa.me/919876543210",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/gardening_23-2148020411.jpg"
      imageAlt="Shraddha Nursery vibrant greenery"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/orange-petaled-flowers-hanging-plant-closeup_209303-6.jpg",
          alt: "Orange Petaled Flowers",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-red-green-caladium-plants_209303-20.jpg",
          alt: "Red and Green Caladium",
        },
        {
          src: "http://img.b2bpic.net/free-photo/many-pots-with-variety-plants-interior-room_169016-17840.jpg",
          alt: "Many pots",
        },
        {
          src: "http://img.b2bpic.net/free-photo/plants-leaves-greenhouse_23-2147685443.jpg",
          alt: "Plants in greenhouse",
        },
        {
          src: "http://img.b2bpic.net/free-photo/friends-having-sustainable-garden-indoors_23-2148999362.jpg",
          alt: "Friends gardening",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Locally Grown",
        },
        {
          type: "text",
          text: "Expert Guidance",
        },
        {
          type: "text",
          text: "Fast Delivery",
        },
        {
          type: "text",
          text: "Sustainable",
        },
        {
          type: "text",
          text: "Quality Guaranteed",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Shraddha Nursery: Your Local Green Hub"
      metrics={[
        {
          icon: Award,
          label: "Google Rating",
          value: "4.8+",
        },
        {
          icon: Users,
          label: "Happy Gardeners",
          value: "500+",
        },
        {
          icon: Leaf,
          label: "Plant Varieties",
          value: "200+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      features={[
        {
          title: "Affordable Pricing",
          description: "High-quality plants that don't break the bank.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-happy-people-with-plants_23-2149383707.jpg",
          imageAlt: "Affordable advice",
        },
        {
          title: "Wide Variety",
          description: "From indoor succulents to large garden shrubs.",
          imageSrc: "http://img.b2bpic.net/free-photo/cactus-houseplant-decoration-window_53876-14171.jpg",
          imageAlt: "Plant variety",
        },
        {
          title: "Friendly Guidance",
          description: "Expert advice to keep your plants thriving.",
          imageSrc: "http://img.b2bpic.net/free-photo/greenhouse-owner-presenting-flowers-options-potential-customer-retailer_158595-6970.jpg",
          imageAlt: "Service",
        },
      ]}
      title="Why Choose Us?"
      description="We combine local expertise with a deep love for greenery to give you the best planting experience in Airoli."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Snake Plant",
          price: "₹150",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-with-indoor-plants_23-2151024998.jpg",
          imageAlt: "Snake Plant",
        },
        {
          id: "p2",
          name: "Peace Lily",
          price: "₹200",
          imageSrc: "http://img.b2bpic.net/free-photo/white-lily-vase-yellow_1398-131.jpg",
          imageAlt: "Peace Lily",
        },
        {
          id: "p3",
          name: "Bonsai Collection",
          price: "₹800",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-holding-beautiful-house-plant_23-2148488511.jpg",
          imageAlt: "Bonsai",
        },
        {
          id: "p4",
          name: "Succulents",
          price: "₹99",
          imageSrc: "http://img.b2bpic.net/free-photo/collections-cactus-buckets-stones-organisms-buckets_53876-42325.jpg",
          imageAlt: "Succulents",
        },
        {
          id: "p5",
          name: "Money Plant",
          price: "₹120",
          imageSrc: "http://img.b2bpic.net/free-photo/cactus_23-2148006051.jpg",
          imageAlt: "Money Plant",
        },
        {
          id: "p6",
          name: "Rose Bush",
          price: "₹250",
          imageSrc: "http://img.b2bpic.net/free-photo/yellow-rose-buds_1268-14618.jpg",
          imageAlt: "Rose Bush",
        },
      ]}
      title="Popular Categories"
      description="Explore our curated selection of plants for your home and garden."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100%",
          title: "Plant Health Guarantee",
          items: [
            "Hand-picked daily",
            "Pest-free assurance",
          ],
        },
        {
          id: "m2",
          value: "24/7",
          title: "Care Support",
          items: [
            "Ask us anything",
            "Growth guidance",
          ],
        },
        {
          id: "m3",
          value: "48 hrs",
          title: "Bulk Delivery",
          items: [
            "Quick local transport",
            "Safety ensured",
          ],
        },
      ]}
      title="Grow With Us"
      description="We've helped hundreds of residents across Navi Mumbai turn their balconies into green sanctuaries."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="Shraddha Nursery is my go-to place in Airoli! The plants are always healthy, and the staff gave me excellent advice."
      rating={5}
      author="Anjali Deshmukh"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-woman-talking-phone-with-her-friend_1153-11.jpg",
          alt: "Anjali",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-modern-man-performing-housework-gentle-dreamy-atmosphere_23-2151469400.jpg",
          alt: "Rahul",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-young-mother-with-little-son-home_273609-14784.jpg",
          alt: "Sunita",
        },
        {
          src: "http://img.b2bpic.net/free-photo/women-working-greenhouse-with-flowerpots_1157-30885.jpg",
          alt: "Vikram",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-working-digital-tablet-office_329181-12088.jpg",
          alt: "Priya",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="blur-reveal"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you provide bulk/wholesale?",
          content: "Yes, we specialize in bulk orders.",
        },
        {
          id: "f2",
          title: "Can you help me choose plants for my balcony?",
          content: "Absolutely! Visit us for recommendations.",
        },
        {
          id: "f3",
          title: "Do you deliver plants?",
          content: "We offer quick local delivery within Airoli.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Get answers to common queries about our plants and services."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Visit Us"
      title="Ready to get started?"
      description="Drop by our Airoli nursery or message us on WhatsApp."
      buttons={[
        {
          text: "Call Now",
          href: "tel:+919876543210",
        },
        {
          text: "WhatsApp Us",
          href: "https://wa.me/919876543210",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Shraddha Nursery"
      copyrightText="© 2025 Shraddha Nursery. All rights reserved."
      socialLinks={[
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: MapPin,
          href: "#",
          ariaLabel: "Google Maps",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
