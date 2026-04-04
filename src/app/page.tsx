import Navbar from "@/components/datachondria/Navbar";
import Hero from "@/components/datachondria/Hero";
import Concept from "@/components/datachondria/Concept";
import Pipeline from "@/components/datachondria/Pipeline";
import Problems from "@/components/datachondria/Problems";
import UseCases from "@/components/datachondria/UseCases";
import ValueProp from "@/components/datachondria/ValueProp";
import CTA from "@/components/datachondria/CTA";
import Footer from "@/components/datachondria/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Concept />
      <Pipeline />
      <Problems />
      <UseCases />
      <ValueProp />
      <CTA />
      <Footer />
    </main>
  );
}
