import { Header } from "@/components/jetsmart/Header";
import { Topbar } from "@/components/jetsmart/Topbar";
import { Hero } from "@/components/jetsmart/Hero";
import { BookingWidget } from "@/components/jetsmart/BookingWidget";
import { Highlights } from "@/components/jetsmart/Highlights";
import { Shortcuts } from "@/components/jetsmart/Shortcuts";
import { Alianzas } from "@/components/jetsmart/Alianzas";
import { Faqs } from "@/components/jetsmart/Faqs";
import { Newsletter } from "@/components/jetsmart/Newsletter";
import { Footer } from "@/components/jetsmart/Footer";
import { Chatbot } from "@/components/jetsmart/Chatbot";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <Topbar />
      <main className="flex-1">
        <Hero />
        <BookingWidget />
        <Highlights />
        <Shortcuts />
        <Alianzas />
        <Faqs />
        <Newsletter />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
