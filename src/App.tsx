import Navbar from "./Navbar";
import Hero from "./Hero";
import Projects from "./Projects";
import Gallery from "./Gallery";
import Footer from "./Footer";
import Experience from "./Experience";
import Btn from "./Btn";

const App = () => {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-2xl px-6 pt-48 space-y-32">
        <Hero />
        <Experience/>
        <Projects/>
      </main>

      <div className="mx-auto w-full max-w-4xl px-6 pt-10 space-y-32">
        <Gallery/>
      </div>
      <div className="mx-auto w-full max-w-2xl px-6 pt-20 space-y-32">
        <Btn/>
      </div>
      <div className="mx-auto w-full max-w-2xl p-12">
        <Footer/>
      </div>
    </>
  );
};

export default App;
