import { Nav } from "@/components/Nav";
import { About, Contact, Experience, Footer, Hero, Marquee, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
