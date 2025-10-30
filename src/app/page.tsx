"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Award, Bed, Briefcase, Building, Crown, Gift, HelpCircle, Heart, MapPin, Phone, Sparkles, Star, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "About", id: "about" },
            { name: "Rooms", id: "rooms" },
            { name: "Amenities", id: "amenities" },
            { name: "Dining", id: "dining" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Grand Azure Hotel"
          button={{
            text: "Book Now",
            href: "https://booking.example.com"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Luxury Redefined"
          description="Experience unparalleled elegance and comfort at Grand Azure Hotel. Where every moment becomes a cherished memory."
          tag="5-Star Excellence"
          tagIcon={Star}
          buttons={[
            {
              text: "Reserve Your Stay",
              href: "https://booking.example.com"
            },
            {
              text: "Explore Rooms",
              href: "rooms"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/1755288/pexels-photo-1755288.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Luxury hotel lobby with modern architecture"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Excellence in Hospitality"
          description="Since 1952, Grand Azure Hotel has been the pinnacle of luxury hospitality, offering world-class service and unforgettable experiences to discerning travelers from around the globe."
          tag="Our Heritage"
          tagIcon={Crown}
          buttons={[
            {
              text: "Learn More",
              href: "about"
            }
          ]}
          bulletPoints={[
            {
              title: "Award-Winning Service",
              description: "Recognized globally for exceptional hospitality and guest satisfaction",
              icon: Award
            },
            {
              title: "Prime Location",
              description: "Located in the heart of the city with breathtaking views and easy access",
              icon: MapPin
            },
            {
              title: "Luxury Amenities",
              description: "World-class spa, fine dining, and exclusive facilities for your comfort",
              icon: Sparkles
            }
          ]}
          imageSrc="https://images.pexels.com/photos/6957079/pexels-photo-6957079.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Luxury hotel spa and wellness center"
          imagePosition="right"
        />
      </div>

      <div id="amenities" data-section="amenities">
        <FeatureCardThree
          title="World-Class Amenities"
          description="Discover our exceptional facilities designed to exceed your expectations"
          tag="Facilities"
          tagIcon={Building}
          features={[
            {
              id: "01",
              title: "Luxury Spa & Wellness",
              description: "Rejuvenate your senses with our award-winning spa treatments and wellness facilities",
              imageSrc: "https://images.pexels.com/photos/6957079/pexels-photo-6957079.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Luxury spa treatment room"
            },
            {
              id: "02",
              title: "Infinity Pool",
              description: "Swim in our rooftop infinity pool with panoramic city skyline views",
              imageSrc: "https://images.pexels.com/photos/2736187/pexels-photo-2736187.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Rooftop infinity pool with city views"
            },
            {
              id: "03",
              title: "Fitness Center",
              description: "State-of-the-art equipment and personal training services available 24/7",
              imageSrc: "https://images.pexels.com/photos/7031706/pexels-photo-7031706.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Modern hotel fitness center"
            }
          ]}
        />
      </div>

      <div id="rooms" data-section="rooms">
        <ProductCardOne
          title="Luxury Accommodations"
          description="Choose from our selection of elegantly appointed rooms and suites"
          tag="Rooms & Suites"
          tagIcon={Bed}
          products={[
            {
              id: "1",
              name: "Deluxe King Room",
              price: "$299/night",
              imageSrc: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Deluxe king room with city view",
              onProductClick: () => window.open('https://booking.example.com/deluxe', '_blank')
            },
            {
              id: "2",
              name: "Presidential Suite",
              price: "$899/night",
              imageSrc: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Presidential suite with luxury amenities",
              onProductClick: () => window.open('https://booking.example.com/presidential', '_blank')
            },
            {
              id: "3",
              name: "Ocean View Suite",
              price: "$549/night",
              imageSrc: "https://images.pexels.com/photos/28054891/pexels-photo-28054891.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Ocean view suite with private balcony",
              onProductClick: () => window.open('https://booking.example.com/ocean', '_blank')
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Experience Packages"
          description="Curated experiences designed to make your stay unforgettable"
          tag="Special Offers"
          tagIcon={Gift}
          plans={[
            {
              id: "romantic",
              badge: "Most Popular",
              badgeIcon: Heart,
              price: "$199/night",
              subtitle: "Perfect for couples seeking romance",
              buttons: [
                {
                  text: "Book Romance Package",
                  href: "https://booking.example.com/romantic"
                },
                {
                  text: "Learn More",
                  href: "packages"
                }
              ],
              features: [
                "Champagne welcome",
                "Rose petal turndown",
                "Couples spa treatment",
                "Private dinner setup"
              ]
            },
            {
              id: "business",
              badge: "Business Excellence",
              badgeIcon: Briefcase,
              price: "$149/night",
              subtitle: "Ideal for business travelers",
              buttons: [
                {
                  text: "Book Business Package",
                  href: "https://booking.example.com/business"
                },
                {
                  text: "Contact Sales",
                  href: "contact"
                }
              ],
              features: [
                "High-speed WiFi",
                "Executive lounge access",
                "Business center privileges",
                "Late checkout included"
              ]
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Excellence by Numbers"
          description="Our commitment to exceptional service reflected in guest satisfaction"
          tag="Achievements"
          tagIcon={TrendingUp}
          metrics={[
            {
              id: "1",
              value: "98%",
              description: "Guest Satisfaction Rate"
            },
            {
              id: "2",
              value: "50K+",
              description: "Happy Guests Annually"
            },
            {
              id: "3",
              value: "4.9",
              description: "Average Review Rating"
            },
            {
              id: "4",
              value: "72",
              description: "Years of Excellence"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Guest Experiences"
          description="Discover what our valued guests say about their stay with us"
          tag="Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Business Executive",
              company: "Tech Innovations Inc",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Sarah Johnson"
            },
            {
              id: "2",
              name: "Michael & Emma Chen",
              role: "Anniversary Celebration",
              company: "Celebrating 10 Years",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/7968288/pexels-photo-7968288.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Michael and Emma Chen"
            },
            {
              id: "3",
              name: "Rodriguez Family",
              role: "Family Vacation",
              company: "Summer Holiday 2024",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/4661929/pexels-photo-4661929.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Rodriguez family"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Conference Attendee",
              company: "Global Summit",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/3839219/pexels-photo-3839219.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of David Kim"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Everything you need to know for your stay at Grand Azure Hotel"
          tag="Help"
          tagIcon={HelpCircle}
          faqs={[
            {
              id: "1",
              title: "What is your check-in and check-out policy?",
              content: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request, subject to availability."
            },
            {
              id: "2",
              title: "Do you offer airport transportation?",
              content: "Yes, we provide complimentary shuttle service to and from the airport. Please contact our concierge 24 hours in advance to arrange pickup."
            },
            {
              id: "3",
              title: "What dining options are available?",
              content: "We feature three restaurants: Azure Fine Dining, Casual Café, and the Rooftop Bar. Room service is available 24/7 for your convenience."
            },
            {
              id: "4",
              title: "Is parking available at the hotel?",
              content: "Yes, we offer complimentary self-parking and valet parking services. Our secure parking garage has 24-hour security surveillance."
            },
            {
              id: "5",
              title: "What is your cancellation policy?",
              content: "Standard reservations can be cancelled up to 24 hours before arrival without penalty. Special packages and suites may have different cancellation terms."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Contact"
          tagIcon={Phone}
          title="Ready to Experience Luxury?"
          description="Contact our dedicated concierge team to plan your perfect stay or make special arrangements for your visit."
          inputPlaceholder="Enter your email"
          buttonText="Get In Touch"
          termsText="By contacting us, you agree to receive communications about your stay and our exclusive offers."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Grand Azure Hotel"
          columns={[
            {
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Story", href: "story" },
                { label: "Awards", href: "awards" }
              ]
            },
            {
              items: [
                { label: "Rooms & Suites", href: "rooms" },
                { label: "Amenities", href: "amenities" },
                { label: "Dining", href: "dining" }
              ]
            },
            {
              items: [
                { label: "Contact", href: "contact" },
                { label: "Reservations", href: "https://booking.example.com" },
                { label: "Concierge", href: "concierge" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}