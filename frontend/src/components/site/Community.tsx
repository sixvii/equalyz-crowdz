import join1 from "../../assets/join1.png";
import join2 from "../../assets/join2.png";
import join3 from "../../assets/join3.png";


const contributor = join1;
const reviewer = join2;
const superReviewer = join3;

const roles = [
  {
    image: contributor,
    title: "Join as a Contributor",
    intro: "Help build the largest dataset of African languages and earn while doing it.",
    points: [
      ["Submit text or audio", " in your local language"],
      ["Work anytime, anywhere", " with your phone or computer."],
      ["Earn extra cash", " by completing simple tasks."],
    ],
  },
  {
    image: reviewer,
    title: "Join as a Reviewer",
    intro: "Ensure the quality and accuracy of African language datasets.",
    points: [
      ["Review and approve tasks", " submitted by contributors."],
      ["Check accuracy", " and improve data quality."],
      ["Support AI", " that understands African languages."],
    ],
  },
  {
    image: superReviewer,
    title: "Join as a Super Reviewer",
    intro: "Lead quality and shape the future of African AI.",
    points: [
      ["Review contributor and reviewer's profile.", ""],
      ["Oversee dataset quality", " and ensure high standards."],
      ["Mentor the community", " and unlock higher rewards."],
    ],
  },
];

export function Community() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-8xl px-4 py-14 md:px-30 lg:py-20">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl lg:text-5xl">
          Join Our Community of Equalyzers
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {roles.map((r) => (
            <article key={r.title} className="flex flex-col gap-4 rounded-xl  shadow-[0_18px_40px_-24px_oklch(0_0_0/0.4)] ">
              <img
                src={r.image}
                alt={r.title}
                loading="lazy"
                width={800}
                height={600}
                className="h-76 w-full rounded-t-xl object-cover sm:h-64"
              />
              <div className='pt-3 pb-7 px-4'>
                <h3 className=" text-2xl font-[700] md:text-4xl">{r.title}</h3>
              <p className="mt-3 text-[20px] text-foreground/80">{r.intro}</p>
              <ul className="mt-4 space-y-3">
                {r.points.map(([bold, rest]) => (
                  <li key={bold} className="flex gap-3 text-[21px] leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full text-[20px] bg-foreground" />
                    <span>
                      <strong className="font-bold">{bold}</strong>
                      {rest}
                    </span>
                  </li>
                ))}
              </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
