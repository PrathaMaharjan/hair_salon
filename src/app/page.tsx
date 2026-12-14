import Image from "next/image";
import { Book, instagram, Wordmark } from "./common";
import Hero from "./hero";
import Navigation from "./navigation";
import ScrollEffects from "./scroll-effects";

const services = [
  ["Cuts & styling", "Haircuts, washes and blowouts, curls, and flat iron styling. Bring a photo or talk through a shape that works with your natural texture."],
  ["Colour & highlights", "Choose a full colour change, a root touch-up or grey coverage. For dimension, ask about balayage, babylights, highlights or ombré."],
  ["Treatments & texture", "Hair and oil spas, Olaplex treatments, keratin smoothing, straightening and perms. Ask your stylist which option fits your hair and routine."],
  ["Barbering", "Keep the sides short with a taper or fade, shape your beard with a trim, or book a clean shave."],
  ["Beauty & nails", "Facials, threading and waxing, plus manicures, pedicures and nail extensions."],
];

const looks = [
  ["fringe", "Soft layers", "Shoulder-length layers with a wispy fringe"],
  ["fade", "Low taper", "Short textured crop with a low taper fade"],
  ["balayage", "Caramel balayage", "Caramel highlights through long brunette waves"],
];

const questions = [
  ["How do I book an appointment?", "Choose Book now, then pick a date and time. Select your service and stylist, add your contact details and confirm the appointment."],
  ["Can I book for two people?", "Yes. Choose “Book a Group Appointment” on the booking page to arrange visits for two or more people together."],
  ["What should I bring to my first visit?", "Bring a photo of a cut or colour you like. If you’re planning a colour change, tell your stylist about any dyes or treatments you’ve used recently."],
  ["How can I check the price?", "Select a service on the booking page to see the price and estimated time before you confirm. For help choosing a service, call the salon."],
];

const map = "https://www.google.com/maps/place/Hairplay-Zone/@27.6559441,85.3199154,17z/data=!4m6!3m5!1s0x39eb19f05e7cd625:0xdde2bea4c1518f5c!8m2!3d27.6559441!4d85.3199154!16s%2Fg%2F11h9pl9ylg";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <ScrollEffects />
        <Hero />
        <section id="services" className="section services">
          <div className="crop" data-reveal>
            <Image src="/images/cut.webp" alt="A stylist trimming a section of hair" fill />
          </div>
          <div className="service-menu" data-reveal>
            <p className="label">Hairplay-Zone</p>
            <h2>Our services</h2>
            <div className="list">
              {services.map(([name, description]) => (
                <details key={name} name="service">
                  <summary>{name}</summary>
                  <p>{description}</p>
                </details>
              ))}
            </div>
            <Book />
          </div>
        </section>
        <section id="lookbook" className="section lookbook">
          <div className="section-heading" data-reveal>
            <div>
              <p className="label">Style inspiration</p>
              <h2>The lookbook</h2>
            </div>
            <a className="text-link" href={instagram}>See our work on Instagram</a>
          </div>
          <div className="looks">
            {looks.map(([src, title, alt]) => (
              <figure key={src} data-reveal>
                <div className="crop">
                  <Image src={`/images/${src}.webp`} alt={alt} fill />
                </div>
                <figcaption>{title}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section id="faq" className="section faq" data-reveal>
          <div>
            <p className="label">FAQs</p>
            <h2>Before your visit</h2>
          </div>
          <div className="list">
            {questions.map(([question, answer]) => (
              <details key={question} name="question">
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="booking" aria-labelledby="booking-title">
          <div className="backdrop">
            <Image src="/images/stylist.webp" alt="" fill />
          </div>
          <h2 id="booking-title" data-reveal>Take a seat</h2>
          <Book />
        </section>
        <section id="visit" className="section visit" data-reveal>
          <div>
            <p className="label">Nakhipot, Lalitpur</p>
            <h2>Visit us</h2>
          </div>
          <div className="details">
            <div>
              <h3>The salon</h3>
              <address>Bishal Chowk, Nakhipot Road<br />Lalitpur 44700, Nepal</address>
              <a className="text-link" href={map}>Get directions</a>
            </div>
            <div>
              <h3>Opening hours</h3>
              <p>Every day<br />10 am to 7 pm</p>
            </div>
            <div>
              <h3>Appointments</h3>
              <a href="tel:+9779749425211">+977 974 942 5211</a><br />
              <a href={instagram}>@hairplayzone</a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <Wordmark />
        <small>© {new Date().getFullYear()} Hairplay-Zone</small>
        <a href="#home">Back to top</a>
      </footer>
    </>
  );
}
