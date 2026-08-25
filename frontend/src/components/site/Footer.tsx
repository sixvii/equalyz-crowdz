import { BriefcaseBusiness, Camera, Globe2, Mail, MapPin, Phone, PlayCircle } from "lucide-react";

const socials = [
  { Icon: Globe2, label: "Facebook" },
  { Icon: XIcon, label: "X" },
  { Icon: Camera, label: "Instagram" },
  { Icon: BriefcaseBusiness, label: "LinkedIn" },
  { Icon: PlayCircle, label: "YouTube" },
];

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.9 2H22l-7.1 8.1L23.2 22h-6.6l-5.2-6.8L5.5 22H2.4l7.6-8.7L1.2 2h6.8l4.7 6.2L18.9 2Zm-1.1 18h1.7L7.3 3.8H5.5L17.8 20Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <h2 className="inline-block border-b-4 border-flame pb-2 text-3xl font-extrabold text-brand sm:text-4xl">
          Get in Touch
        </h2>

        <div className="mt-8 flex flex-wrap gap-4">
          {socials.map(({ Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="grid h-12 w-12 place-items-center rounded-full bg-brand text-brand-foreground transition-opacity hover:opacity-85"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-flame text-flame-foreground">
              <Mail className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="font-bold text-brand">Email</p>
              <p className="mt-1 break-words text-foreground/80">sales@equalyz.ai</p>
            </div>
          </div>

          <div className="flex gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-flame text-flame-foreground">
              <Phone className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="font-bold text-brand">Phone</p>
              <p className="mt-1 text-foreground/80">+234 906 200 0127</p>
            </div>
          </div>

          <div className="flex gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-flame text-flame-foreground">
              <MapPin className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="font-bold text-brand">Address</p>
              <p className="mt-1 font-bold">Nigerian Office:</p>
              <p className="mt-1 text-foreground/80">
                33, Queens Street Off Alagomeji, Herbert Macaulay Way, Yaba, Lagos, Nigeria.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-flame text-flame-foreground">
              <MapPin className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="font-bold text-brand">Address</p>
              <p className="mt-1 font-bold">US Office:</p>
              <p className="mt-1 text-foreground/80">
                EqualyzAI Inc. 2001 L Street N.W. Washington DC 20036
              </p>
              <p className="mt-2 text-foreground/80">202 8975 477</p>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
