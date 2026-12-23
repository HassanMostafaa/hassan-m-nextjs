import { ArrowUpRight, FileText, Mail, MapPin, Phone } from "lucide-motion";
import { ContactForm } from "@/src/components/contact/ContactForm";
import { pageMetadata } from "@/src/data/site";
import { ResumeButton } from "@/src/components/resume/ResumeButton";
import Link from "next/link";

export const metadata = pageMetadata(
  "Contact",
  "Contact Hassan Mohamed in Dubai about frontend engineering, web platforms, and headless CMS projects.",
  "/contact",
);

const contactDetails = [
  {
    label: "Email",
    value: "hassan.mostafa2251@gmail.com",
    href: "mailto:hassan.mostafa2251@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+971 50 958 5217",
    href: "tel:+971509585217",
    icon: Phone,
  },
  { label: "Location", value: "Dubai, UAE", icon: MapPin },
  {
    label: "Resume",
    value: "View resume",
    icon: FileText,
  },
];

export default function ContactPage() {
  return (
    <main>
      <div className="container flex flex-col gap-16 py-10 sm:gap-20 sm:py-10">
        <header className="flex flex-col gap-5">
          <p className="text-xs tracking-[0.18em] text-brand">CONTACT</p>
          <h1 className="max-w-4xl text-4xl leading-tight font-light text-foreground sm:text-6xl">
            Let’s talk about what you’re building.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed font-light text-muted sm:text-lg">
            Have a project, role, or idea in mind? Send me a message and I’ll
            get back to you soon.
          </p>
        </header>

        <section className="grid gap-10 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <p className="text-xs tracking-[0.16em] text-brand">DETAILS</p>
              <h2 className="text-2xl font-light text-foreground sm:text-3xl">
                Reach me directly
              </h2>
            </div>

            <dl className="grid gap-px border border-border-strong bg-border-strong sm:grid-cols-2 lg:grid-cols-1">
              {contactDetails.map((detail) => (
                <div
                  key={detail.label}
                  data-motion-icon-group
                  className="flex items-center gap-4 bg-background/90 p-5"
                >
                  <detail.icon
                    aria-hidden="true"
                    trigger="parent-hover"
                    size={20}
                    className="shrink-0 text-brand"
                  />
                  <div className="flex flex-col gap-1">
                    <dt className="text-xs tracking-[0.12em] text-muted-foreground uppercase">
                      {detail.label}
                    </dt>
                    <dd className="break-words text-base text-foreground">
                      {detail.label === "Resume" ? (
                        <ResumeButton
                          variant="text"
                          size="sm"
                          className="!h-auto !px-0 !py-0 !text-base !tracking-normal"
                          endIcon={
                            <ArrowUpRight trigger="parent-hover" size={14} />
                          }
                        >
                          {detail.value}
                        </ResumeButton>
                      ) : detail.href ? (
                        <a
                          href={detail.href}
                          className="inline-flex items-center gap-1 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        detail.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <p className="text-xs tracking-[0.16em] text-brand">MESSAGE</p>
              <h2 className="text-2xl font-light text-foreground sm:text-3xl">
                Send me a note
              </h2>
              <p className="text-muted text-xs">
                Although noone really uses these forms so you can just reach me
                via{" "}
                <Link
                  className="underline"
                  target="_blank"
                  href="https://wa.me/971509585217"
                >
                  WhatsApp
                </Link>
              </p>
            </div>
            <ContactForm />
          </div>
        </section>

        <section aria-labelledby="map-heading" className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="text-xs tracking-[0.16em] text-brand">LOCATION</p>
            <h2
              id="map-heading"
              className="text-2xl font-light text-foreground sm:text-3xl"
            >
              Based in Dubai, UAE
            </h2>
          </div>
          <div className="aspect-[16/9] overflow-hidden border border-border-strong bg-surface sm:aspect-[2.4]">
            <iframe
              title="Map showing Dubai, United Arab Emirates"
              src="https://maps.google.com/maps?q=Dubai%2C%20UAE&z=11&output=embed"
              className="h-full w-full border-0 grayscale transition-[filter] duration-500 hover:grayscale-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      </div>
    </main>
  );
}
