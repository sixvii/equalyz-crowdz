import globalMap from "../../assets/GlobalMap.png";
import { StoreBadges } from "./StoreBadges";


export function Hero() {
  return (
    <section id="home" className="bg-[#263E21] text-brand-foreground">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:gap-15 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-20">
        <div className="order-2 lg:order-1">
          <img
            src={globalMap}
            alt="World map showing Equalyz Crowd contributor locations"
            width={1400}
            height={765}
            className="w-full opacity-90"
          />
        </div>

        <div className="order-1 lg:order-2">
          <h1 className="font-display text-3xl font-[650] leading-tight sm:text-4xl lg:text-6xl">
            Contributing to the largest hyper local dataset for Africa.
          </h1>
          <p className="mt-5 font-display text-[15px] font-[550] md:text-[35px] md:max-w-[500px]">
            Get paid for completing simple tasks!
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-brand-foreground/85 md:text-[24px]">
            We are democratizing artificial intelligence for the continent's diverse linguistic
            communities. We specialize in collecting hyperlocal, multimodal datasets to develop
            powerful domain-specific Small Language Models (SLMs) and inclusive AI agents. Our
            mission is to unlock opportunities for native speakers by enabling them to interact
            with technology in their mother tongues.
          </p>
          <StoreBadges className="mt-8" />
        </div>
      </div>
    </section>
  );
}
