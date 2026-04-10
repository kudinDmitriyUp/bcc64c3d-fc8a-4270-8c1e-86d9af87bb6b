"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="mediumSizeLargeTitles"
        background="noise"
        cardStyle="gradient-bordered"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Collection",
          id: "products",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Jastin"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Jastin Floral Studio"
      description="Where nature's elegance meets bespoke artistry. We create unforgettable floral moments for every occasion."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-blooming-roses-vase_23-2150718995.jpg",
          imageAlt: "elegant floral studio arrangement",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/leaf-branch-vase-table_23-2148925375.jpg",
          imageAlt: "fresh flowers flat lay",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-provance-living-room-with-brown-sofa-near-fireplace-with-flowers-candles_8353-8450.jpg",
          imageAlt: "elegant floral studio arrangement",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-sant-jordi-day-books-roses_23-2151197568.jpg",
          imageAlt: "fresh flowers flat lay",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/white-floral-arrangement-with-candle-books_9975-133808.jpg",
          imageAlt: "elegant floral studio arrangement",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-sant-jordi-day-books-roses_23-2151197567.jpg",
          imageAlt: "fresh flowers flat lay",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/delicate-roses-vase-by-window_23-2150772488.jpg",
          imageAlt: "elegant floral studio arrangement",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/natural-composition-with-variety-plants_23-2147601210.jpg",
          imageAlt: "fresh flowers flat lay",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/spring-background-with-bouquet-ranunculus-flowers_169016-50037.jpg",
          imageAlt: "elegant floral studio arrangement",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-flowers-white-wooden-surface_23-2147609586.jpg",
          imageAlt: "fresh flowers flat lay",
        },
      ]}
      buttons={[
        {
          text: "Explore Collection",
          href: "#products",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/fall-winter-bouquet-with-hot-flowers-cinnamon-sticks_114579-1739.jpg",
          alt: "Fall winter bouquet",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-cute-bouquet-roses_23-2148387956.jpg",
          alt: "Cute bouquet of roses",
        },
        {
          src: "http://img.b2bpic.net/free-photo/lady-holding-flower-bouquet-side-view_23-2148442497.jpg",
          alt: "Lady holding bouquet",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-bouquet-roses_23-2151618106.jpg",
          alt: "Beautiful roses",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-working-with-dried-plants-medium-shot_23-2149513660.jpg",
          alt: "Woman working with plants",
        },
      ]}
      avatarText="Trusted by 500+ happy clients"
      marqueeItems={[
        {
          type: "text",
          text: "Artisanal",
        },
        {
          type: "text",
          text: "Sustainable",
        },
        {
          type: "text",
          text: "Handcrafted",
        },
        {
          type: "text",
          text: "Bespoke",
        },
        {
          type: "text",
          text: "Freshly Cut",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Our Passion",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/pretty-female-florist-arranging-flowers-vase_23-2147929185.jpg",
          alt: "Florist at work",
        },
        {
          type: "text",
          content: "for Botanical Artistry",
        },
      ]}
      buttons={[
        {
          text: "Learn More",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "Jastin",
          name: "Classic Rose Bundle",
          price: "$65",
          rating: 5,
          reviewCount: "24",
          imageSrc: "http://img.b2bpic.net/free-photo/grey-paper-bouquet-white-roses-standing-black-wooden-chair_114579-1853.jpg",
        },
        {
          id: "2",
          brand: "Jastin",
          name: "Wildflower Charm",
          price: "$45",
          rating: 5,
          reviewCount: "18",
          imageSrc: "http://img.b2bpic.net/free-photo/botanical-herbs-paper_23-2151888379.jpg",
        },
        {
          id: "3",
          brand: "Jastin",
          name: "Spring Tulip Box",
          price: "$55",
          rating: 4,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/yellow-watering-can-with-beautiful-tulips_23-2147600680.jpg",
        },
        {
          id: "4",
          brand: "Jastin",
          name: "Orchid Elegance",
          price: "$85",
          rating: 5,
          reviewCount: "30",
          imageSrc: "http://img.b2bpic.net/free-photo/flower-bouquet-wooden-stand-with-candies-candles_114579-2064.jpg",
        },
        {
          id: "5",
          brand: "Jastin",
          name: "Garden Daisy Basket",
          price: "$50",
          rating: 4,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/composition-with-beautiful-fresh-flowers_169016-1429.jpg",
        },
        {
          id: "6",
          brand: "Jastin",
          name: "Premium Red Roses",
          price: "$95",
          rating: 5,
          reviewCount: "42",
          imageSrc: "http://img.b2bpic.net/free-photo/bouquet-lying-books_23-2147711724.jpg",
        },
      ]}
      title="Our Floral Collection"
      description="Hand-picked, fresh arrangements crafted to bring joy and beauty to your home."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          date: "Jan 2025",
          title: "Wedding Perfection",
          quote: "The flowers for our wedding were absolutely breathtaking.",
          tag: "Event",
          avatarSrc: "http://img.b2bpic.net/free-photo/little-girl-greeting-mother-with-flowers-mothers-day_1303-21721.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-african-female-florist-smiling-holding-flowers-white-wall-business-owner-happy-meet-clients_176420-12218.jpg",
        },
        {
          id: "2",
          name: "Mark D.",
          date: "Dec 2024",
          title: "Great Service",
          quote: "Fast delivery and the freshest flowers I have ever received.",
          tag: "Gift",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-bride-groom-posing-together_23-2150312081.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/florist-showing-flowers-looking-camera_23-2147762225.jpg",
        },
        {
          id: "3",
          name: "Elena R.",
          date: "Nov 2024",
          title: "Stunning Design",
          quote: "Jastin has an amazing eye for color and texture.",
          tag: "Home",
          avatarSrc: "http://img.b2bpic.net/free-photo/florist-makes-beautiful-bouquet-studio_1157-28418.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-cocktail-dress-gold-chain-bright-spring-pink-makeup-white-background-holds-bouquet-orange-dried-flowers-gift-march-8_343596-8221.jpg",
        },
        {
          id: "4",
          name: "Tom K.",
          date: "Oct 2024",
          title: "Quality Blooms",
          quote: "Best florist in the city, hands down.",
          tag: "Gift",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-woman-with-beautiful-blond-hair-gentle-smile-dressed-green-robe-with-belt-is-working-greenhouse_197531-12311.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-florist-woman-with-rose_23-2147742946.jpg",
        },
        {
          id: "5",
          name: "Lisa M.",
          date: "Sep 2024",
          title: "Birthday Joy",
          quote: "The birthday arrangement was spectacular!",
          tag: "Occasion",
          avatarSrc: "http://img.b2bpic.net/free-photo/roses-bouquet_23-2148013609.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-male-holding-beautiful-flowers-brown-wall_140725-152639.jpg",
        },
      ]}
      title="Customer Stories"
      description="What our cherished clients have to say."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How long do the flowers last?",
          content: "Depending on care, our arrangements can last 7-10 days.",
        },
        {
          id: "2",
          title: "How often should I water them?",
          content: "Check the water level daily; refresh as needed.",
        },
        {
          id: "3",
          title: "Do you offer same-day delivery?",
          content: "Yes, we offer same-day delivery for local orders placed by noon.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-female-gardener-holding-pink-flower-pot_23-2147918533.jpg"
      mediaAnimation="slide-up"
      title="Flower Care FAQ"
      description="How to keep your Jastin blooms looking fresh."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get In Touch"
      description="Have a custom order request? Reach out to our design team today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/florist-holding-box-with-decorations_23-2147742929.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Jastin"
      columns={[
        {
          title: "Studio",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Work",
              href: "#products",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Jastin Floral Studio"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
