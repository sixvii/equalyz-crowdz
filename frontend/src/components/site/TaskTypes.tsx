import { Type, Image as ImageIcon, Video, AudioLines } from "lucide-react";
import taskimg from "../../assets/task.png";

const tasks = [
  {
    icon: Type,
    title: "Text",
    body: "Rephrase, translate, or code mix the given text in various languages or your local dialect.",
    featured: true,
  },
  {
    icon: ImageIcon,
    title: "Image",
    body: "Capture or label everyday images from your environment to teach models local context.",
  },
  {
    icon: Video,
    title: "Video",
    body: "Record short clips of local scenes, gestures and activities in your community.",
  },
  {
    icon: AudioLines,
    title: "Audio",
    body: "Record your voice or transcribe audio in your mother tongue and get paid.",
  },
];

export function TaskTypes() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-8xl px-4 py-14 md:px-30 lg:py-20">
        <h2 className="max-w-[600px] text-3xl font-[700] leading-tight sm:text-4xl lg:text-5xl">
          Complete tasks and{" "}
          <span className="border-b-4 border-brand pb-1">earn</span>{" "}
          <span className="text-brand">money</span>
        </h2>

        <div className="mx-auto mt-10 grid md:max-w-[1300px] lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] lg:gap-15">
         <div className='md:max-w-[500px]'>
           <img
            src={taskimg}
            alt="Two people celebrating with cash earned from completing tasks"
            loading="lazy"
            width={1024}
            height={1024}
            className="h-64 w-full rounded object-cover sm:h-96 lg:h-full"
          />
         </div>

          <div className="grid gap-4 md:gap-10 sm:grid-cols-2 md:max-w-[800px]">
            {tasks.map((t) => (
              <article
                key={t.title}
                className={
                  t.featured
                    ? "group relative z-0 overflow-hidden rounded bg-[#F3F3EF] p-8 shadow-[0_18px_40px_-24px_oklch(0_0_0/0.4)] ring-1 ring-border transition-[transform,box-shadow] duration-300 hover:z-10 hover:scale-[1.03] hover:shadow-[0_22px_45px_-20px_oklch(0_0_0/0.35)]"
                    : "group relative z-0 overflow-hidden rounded bg-[#F3F3EF] p-8 transition-[transform,box-shadow] duration-300 hover:z-10 hover:scale-[1.03] hover:shadow-[0_22px_45px_-20px_oklch(0_0_0/0.35)]"
                }
              >
                <t.icon className="h-8 w-8 text-brand" strokeWidth={2.5} />
                <h3 className="mt-4 text-3xl font-bold transition-transform duration-300 group-hover:-translate-y-2">
                  {t.title}
                </h3>
                <p className="mt-3 max-h-0 overflow-hidden text-[17px] leading-relaxed text-muted-foreground opacity-0 transition-all duration-300 group-hover:max-h-40 group-hover:opacity-100">
                  {t.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
