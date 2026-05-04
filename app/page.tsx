import { Hero } from "@/components/hero";
import { Manifesto } from "@/components/manifesto";
import { Categories } from "@/components/categories";
import { Shop } from "@/components/shop";
import { Services } from "@/components/services";
import { Quiz } from "@/components/quiz";
import { Journal } from "@/components/journal";
import { Reviews } from "@/components/reviews";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="overflow-clip">
      <Hero />
      <Manifesto />
      <Categories />
      <Shop />
      <Services />
      <Quiz />
      <Journal />
      <Reviews />
      <Faq />
      <Footer />
    </main>
  );
}
