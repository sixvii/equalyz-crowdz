import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { TaskTypes } from "@/components/site/TaskTypes";
import { Community } from "@/components/site/Community";
import { Referral } from "@/components/site/Referral";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <TaskTypes />
        <Community />
        <Referral />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
