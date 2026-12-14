export const instagram = "https://www.instagram.com/hairplayzone/";
const booking = "https://hairplay.crm.chairlyo.com/external-link/hairplaylalitpur";

export function Wordmark() {
  return <a href="#home" className="wordmark" aria-label="Hairplay-Zone home">Hairplay<span>Zone</span></a>;
}

export function Arrow({ angle = -45 }: { angle?: number }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.4" aria-hidden="true" style={{ transform: `rotate(${angle}deg)` }}>
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

export function Book({ short = false }) {
  return (
    <a className="button" href={booking}>
      {short ? "Book now" : "Book an appointment"} <Arrow />
    </a>
  );
}
