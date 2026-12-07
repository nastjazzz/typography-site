import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { UseCases } from "@/components/UseCases";
import { WhyUs } from "@/components/WhyUs";
import { HowWeWork } from "@/components/HowWeWork";
import { Cases } from "@/components/Cases";
import { Clients } from "@/components/Clients";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <UseCases />
        <WhyUs />
        <HowWeWork />
        <Cases />
        <Clients />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
