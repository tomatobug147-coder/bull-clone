import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedIn from "@/components/FeaturedIn";
import About from "@/components/About";
import Roadmap from "@/components/Roadmap";
import HowToBuy from "@/components/HowToBuy";
import Footer from "@/components/Footer";
import BestWallet from "@/components/BestWallet";
import News from "@/components/News";
import FAQs from "@/components/FAQs";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FeaturedIn />
        <About />
        <BestWallet />
        <HowToBuy />
        <Roadmap />
        <News />
        <FAQs />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
