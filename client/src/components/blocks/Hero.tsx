import type { Content } from "@/types/content";

const Hero = ({ content }: { content: Content }) => {
  return (
    <section className="p-4 space-y-6 md:space-y-10 w-full md:max-w-3xl mx-auto">
      <div className="h-82 w-full bg-[url('/hero.png')] bg-cover bg-center rounded-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="text-white px-6 space-y-4 mt-auto absolute bottom-10 z-10">
          <h2 className="text-3xl font-extrabold">{content?.title}</h2>
          <p className="text-slate-200">{content?.description}</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
