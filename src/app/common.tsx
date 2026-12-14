export const instagram = "https://www.instagram.com/hairplayzone/";
const booking = "https://hairplay.crm.chairlyo.com/external-link/hairplaylalitpur";

export function Wordmark() {
  return <a href="#home" className="wordmark" aria-label="Hairplay-Zone home">Hairplay<span>Zone</span></a>;
}

export function Book({ short = false }) {
  return (
    <a className="button" href={booking}>
      {short ? "Book now" : "Book an appointment"}
    </a>
  );
}
