import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { FeaturedBooks } from "@/components/home/FeaturedBooks";
import { ContinueReading } from "@/components/home/ContinueReading";
import { AudioStories } from "@/components/home/AudioStories";
import { ReadingChallenge } from "@/components/home/ReadingChallenge";
import { Activities } from "@/components/home/Activities";
import { ParentsSection } from "@/components/home/ParentsSection";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Categories />
        <FeaturedBooks />
        <ContinueReading />
        <AudioStories />
        <ReadingChallenge />
        <Activities />
        <ParentsSection />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
