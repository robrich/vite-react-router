import '../App.css';
import Hero from '../components/Hero';
import Docs from '../components/Docs';
import Social from '../components/Social';

export default function Home() {
  return (
    <>
      <section id="center">
        <Hero />
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <Docs />
        </div>
        <div id="social">
          <Social />
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}
