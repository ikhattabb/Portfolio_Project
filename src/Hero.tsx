import Label from "./label";

const iconClass =
  "ml-1.5 inline-block size-[1.1em] shrink-0 overflow-visible align-[-0.2em]";

const transitionText = "inline-block transition-transform duration-200 ease-out hover:-translate-y-0.5"
const underLineText = "underline decoration-neutral-400 decoration-2 underline-offset-4 hover:decoration-black duration-200"


const Hero = () => {
  return (
    <section className="flex flex-col gap-6 text-neutral-700" id="hero">
      <header className="flex flex-col gap-0.5">
        <h1 className="flex flex-wrap items-center gap-3 text-lg font-bold tracking-tight text-black">
          Your Name
          <Label title="Fresh Graduate"/>
        </h1>
        <p className="text-sm tracking-tight ">
          Your Job-Title
        </p>
      </header>

      <div className="space-y-4">
        <p className="max-w-lg text-base  leading-relaxed">
            I enjoy building{" "}
            <span className="text-blue-500">modern websites
                <svg className={iconClass} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/></svg>
                {" "}
            </span>
            and {""}
            <span className="text-purple-600">interactive experiences
                <svg className={iconClass} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M5 23H3v-2h2v2Zm8 0h-2v-4h2v4ZM3 21H1v-2h2v2Zm4 0H5v-2h2v2Zm-2-2H3v-2h2v2Zm6 0H9v-4h2v4Zm4 0h-2v-4h2v4Zm-6-4H5v-2h4v2Zm10 0h-4v-2h4v2ZM5 13H1v-2h4v2Zm18 0h-4v-2h4v2ZM9 11H5V9h4v2Zm10 0h-4V9h4v2Zm-8-2H9V5h2v4Zm4 0h-2V5h2v4Zm6-6h2v2h-2v2h-2V5h-2V3h2V1h2v2Zm-8 2h-2V1h2v4Z"/></svg>
                {" "}
            </span>
            using {" "}
            <span className="text-cyan-600">React
                <svg className={iconClass} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 22H4v-2h16v2ZM4 20H2V4h2v16Zm18 0h-2V4h2v16ZM8 18H6v-2h2v2Zm8 0h-4v-2h4v2Zm-6-2H8v-2h2v2Zm-2-2H6v-2h2v2ZM20 4H4V2h16v2Z" />
                </svg>
                {" "}
            </span>
            and {" "}
            <span className="text-blue-600">TypeScript
                <svg className={iconClass} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M8 22H4V20H8V22ZM20 22H16V20H20V22ZM4 20H2V16H4V20ZM10 20H8V18H10V20ZM16 20H14V18H16V20ZM22 20H20V16H22V20ZM14 18H10V16H14V18ZM6 16H4V14H6V16ZM10 16H8V14H10V16ZM16 16H14V14H16V16ZM20 16H18V14H20V16ZM4 14H2V10H4V14ZM8 14H6V10H8V14ZM14 14H10V10H14V14ZM18 14H16V10H18V14ZM22 14H20V10H22V14ZM6 10H4V8H6V10ZM10 10H8V8H10V10ZM16 10H14V8H16V10ZM20 10H18V8H20V10ZM4 8H2V4H4V8ZM14 8H10V6H14V8ZM22 8H20V4H22V8ZM10 6H8V4H10V6ZM16 6H14V4H16V6ZM8 4H4V2H8V4ZM20 4H16V2H20V4Z"/></svg>
                {" "}
            </span>
            I care about clean design and the small details that make a difference
        </p>
        <p>
            I'm currently open to graduate development programs, internships, full-time opportunities, and freelance projects.
        </p>
        <p>
            Reach me on {" "}
            <span className={`${transitionText} ${underLineText} text-[#0B63BD]`}>
                <a href="#" target="_blank" rel="noopener noreferrer" className={transitionText}>LinkedIn</a>
            </span>
            {" "}
            or <span className={`${transitionText} ${underLineText} text-violet-700`}>
                <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
            </span>
        </p>
      </div>
    </section>
  );
};

export default Hero;
