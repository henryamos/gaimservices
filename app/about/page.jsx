import Link from "next/link";
import StudioServices from "../../components/StudioServices";
import StudioIntro from "../../components/StudioIntro";

export const metadata = {
  title: "About — Gaimservices",
  description:
    "Learn about Gaimservices and its graphic design, visual identity and motion graphics services.",
};

const services = [
  {
    title: "Graphic design",
    icon: "design",
    description:
      "Flyers, packaging labels, print materials, and social graphics for products, events, and campaigns.",
    image: "breakthrough-hour.webp",
    alt: "Orange and black Breakthrough Hour event flyer",
  },
  {
    title: "Brand identity",
    icon: "brand",
    description:
      "Logos, typography and visual systems designed to work consistently across print and digital.",
    image: "gaimservices-identity-3.webp",
    alt: "Gaimservices monogram and white wordmark",
  },
  {
    title: "Motion graphics",
    icon: "motion",
    description:
      "Animated graphics for social posts, announcements and digital campaigns.",
    image: "motion-graphics-4.webp",
    alt: "The Set Time Series motion graphic with a gold clock face and portrait",
  },
];

export default function AboutPage() {
  return (
    <>
      <StudioIntro>
        <div className="studio-copy">
          <p className="studio-label">About Gaimservices</p>
          <h1>
            Ideas made
            <br />
            visual.
          </h1>
          <p className="studio-description">
            Gaimservices is my independent design practice. I help businesses
            and organizations present themselves clearly through graphic design,
            visual identities and motion graphics.
          </p>
          <Link className="button" href="/portfolio/">
            Explore my work <span className="arrow" aria-hidden="true" />
          </Link>
        </div>
        <div
          className="studio-art"
          aria-label="A selection of Gaimservices brand design work"
        >
          <img
            className="studio-art-main"
            src="/assets/projects/abotsi-brand-identity-2.webp"
            alt="Abotsi brand identity guidelines"
          />
          <img
            className="studio-art-detail"
            src="/assets/projects/cupie-confectioneries-branding-5.webp"
            alt="Cupie Confectioneries packaging design"
          />
          <div className="studio-image-card">
            <img src="/assets/logo.webp" alt="" />
            <div>
              <strong>Gaimservices</strong>
              <span>Independent design practice</span>
            </div>
          </div>
        </div>
      </StudioIntro>
      <StudioServices services={services} />
      <section className="inquiry studio-inquiry">
        <h2>Have a project in mind?</h2>
        <Link className="button" href="/contact/">
          Work with me <span className="arrow" aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
