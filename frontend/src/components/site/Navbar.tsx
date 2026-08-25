import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/jlogo.png.webp";
import logoOnlyAsset from "@/assets/logoonly.png";
import menuAsset from "@/assets/menu.png";

const links = [
  { label: "Home", href: "#home" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact Us", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-[#E3F3E3] backdrop-blur lg:bg-background/95">
      <div className="mx-auto grid max-w-8xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-30 py-5  lg:flex lg:justify-between lg:py-8">
        <a href="#home" className="flex min-w-0 items-center">
          <img
            src={logoAsset}
            alt="Equalyz Crowd"
            className="hidden h-7 w-auto sm:h-9 lg:block"
          />
          <img
            src={logoOnlyAsset}
            alt="Equalyz Crowd"
            className="h-8 w-auto lg:hidden"
          />
        </a>

        <nav className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[20px] font-[550] text-foreground transition-colors hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button size="lg" className="px-7 text-xl">
            Login
          </Button>
          <Button size="lg" variant="outline" className="px-7 text-xl">
            Sign up
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 shrink-0 place-items-center lg:hidden"
        >
          {open ? (
            <X className="h-5 w-5 text-[#077B06]" />
          ) : (
            <span
              className="h-9 w-9 bg-[#077B06]"
              style={{
                maskImage: `url(${menuAsset})`,
                maskPosition: "center",
                maskRepeat: "no-repeat",
                maskSize: "contain",
                WebkitMaskImage: `url(${menuAsset})`,
                WebkitMaskPosition: "center",
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskSize: "contain",
              }}
            />
          )}
        </button>
      </div>

      <div
        className={`absolute right-0 top-full min-h-[calc(100dvh-5rem)] w-full border-t border-border bg-[#E3F3E3] px-4 pb-5 pt-7 shadow-xl transition-transform duration-300 ease-out lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-col px-6">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className=" py-3 text-[22px] font-[550]"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mt-4 flex flex-col gap-5 px-6 ">
          <Button size="lg" className="w-45 text-xl h-13" tabIndex={open ? 0 : -1}>
            Login
          </Button>
          <Button size="lg" variant="outline" className="w-45 h-13 text-xl" tabIndex={open ? 0 : -1}>
            Sign up
          </Button>
        </div>
      </div>
      <div
        className={`fixed inset-0 top-[4.5rem] -z-10 bg-black/20 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
    </header>
  );
}
