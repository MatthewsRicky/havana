

import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Experiences from "@/components/home/Experiences";
import MenuPreview from "@/components/home/MenuPreview";
import Gallery from "@/components/home/Gallery";
import Reservations from "@/components/home/Reservations";
import Locations from "@/components/home/Locations";

export default function Home() {
  return (
    <>

      <main>
        <Hero />
        <About />
        <Experiences />
        <MenuPreview />
        <Gallery />
        <Reservations />
        <Locations />
      </main>

    </>
  );
}
