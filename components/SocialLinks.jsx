export function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BehanceIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 5h5.3a3.3 3.3 0 0 1 0 6.6H3V5Zm0 6.6h5.8a3.7 3.7 0 0 1 0 7.4H3v-7.4ZM15.2 5.5h5.7M21.5 14.3h-8a4.1 4.1 0 0 1 8.2-.2M21.2 17.2a4.2 4.2 0 0 1-7.7-3.1" />
    </svg>
  );
}

export default function SocialLinks({ label = "Connect with Gaimservices" }) {
  return (
    <div className="social-links" role="group" aria-label={label}>
      <a
        href="https://www.instagram.com/gaimservices/"
        aria-label="Instagram"
        title="Instagram"
      >
        <InstagramIcon />
      </a>
      <a
        href="https://www.behance.net/gaimboi"
        aria-label="Behance"
        title="Behance"
      >
        <BehanceIcon />
      </a>
    </div>
  );
}
