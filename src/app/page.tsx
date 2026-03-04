import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedDishes from "@/components/FeaturedDishes";
import MenuPreview from "@/components/MenuPreview";
import OurStory from "@/components/OurStory";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Reservation from "@/components/Reservation";
import Location from "@/components/Location";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-primary)] text-white w-full flex flex-col">
      <Navbar />

      {/* Page Content */}
      <div className="flex-1 w-full">
        <Hero />
        <FeaturedDishes />
        <MenuPreview />
        <OurStory />
        <Gallery />
        <Testimonials />
        <Reservation />
        <Location />
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
