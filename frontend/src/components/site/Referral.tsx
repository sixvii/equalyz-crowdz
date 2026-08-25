import phone from "../../assets/mobile.png";
import { StoreBadges } from "./StoreBadges";

const steps = [
  ["Sign up and get your referral link:", " Create an account on the platform and receive a unique referral link to share with friends."],
  ["Invite friends to join:", " Share your referral link with friends so they can sign up on the platform."],
  ["Earn extra cash:", " When your friends sign up through your link and complete tasks, you earn additional rewards or cash."],
];

export function Referral() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <img
          src={phone}
          alt="Equalyz Crowd mobile app referral screen"
          loading="lazy"
          width={400}
          height={787}
          className="mx-auto w-56 sm:w-72 lg:w-full lg:max-w-md"
        />

        <div>
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Refer your friends and <span className="font-black">earn money</span> in just one click
          </h2>
          <ul className="mt-8 space-y-5">
            {steps.map(([bold, rest]) => (
              <li key={bold} className="flex gap-3 text-base leading-relaxed">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
                <span>
                  <strong className="font-bold">{bold}</strong>
                  {rest}
                </span>
              </li>
            ))}
          </ul>
          <StoreBadges className="mt-9" />
        </div>
      </div>
    </section>
  );
}
