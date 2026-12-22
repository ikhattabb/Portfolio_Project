interface SectionProps {
  title: string;

}

const Section = ({ title }: SectionProps) => {
  return (
    <section
      className="flex min-h-dvh w-full items-center justify-center
                 bg-linear-to-r from-green-200 via-pink-600 to-green-200
                 px-4 py-10"
    >
      <div className="flex w-full max-w-4xl flex-col items-center
                      gap-4 text-center text-white wrap-anywhere">

        <h1 className="text-[clamp(1rem,5vw,3rem)] font-bold">
          {title}
        </h1>

        <p className="text-[clamp(0.875rem,3vw,2.25rem)]">
          Lorem ipsum dolor sit.
        </p>

      </div>
    </section>
  );
};

export default Section;