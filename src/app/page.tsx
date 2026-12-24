import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Making from "@/components/Making";
import Story from "@/components/Story";
import Gallery from "@/components/Gallery";
import Order from "@/components/Order";
import Visit from "@/components/Visit";

export default function Page() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <Making />
        <Story />
        <Gallery />
        <Order />
        <Visit />
      </main>
    </>
  );
}
