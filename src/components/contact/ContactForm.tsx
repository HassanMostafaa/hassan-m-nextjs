"use client";

import { ValidationError, useForm } from "@formspree/react";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/base-components/button/Button";

const FORM_ID = "mkjbqvdy";
// Set false to keep the success confirmation on the contact page.
const REDIRECT_TO_SUCCESS_PAGE = true;

const fieldClassName =
  "w-full border border-border-strong bg-background px-4 py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-1 focus:ring-brand";

export function ContactForm() {
  const router = useRouter();
  const hasRedirected = useRef(false);
  const [state, handleSubmit, reset] = useForm(FORM_ID);

  useEffect(() => {
    if (
      state.succeeded &&
      REDIRECT_TO_SUCCESS_PAGE &&
      !hasRedirected.current
    ) {
      hasRedirected.current = true;
      reset();
      router.replace("/contact/thanks");
    }
  }, [reset, router, state.succeeded]);

  if (state.succeeded && !REDIRECT_TO_SUCCESS_PAGE) {
    return (
      <div
        role="status"
        className="flex flex-col gap-3 border border-brand/30 bg-brand/5 p-5 sm:p-8"
      >
        <p className="text-xs tracking-[0.18em] text-brand">MESSAGE SENT</p>
        <h3 className="text-2xl font-light text-foreground">
          Thanks for reaching out.
        </h3>
        <p className="text-base leading-relaxed text-muted">
          Your message was submitted successfully. I’ll be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 border border-border-strong bg-background/80 p-5 sm:p-8"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-name" className="text-sm text-foreground">
          Name
        </label>
        <input
          id="contact-name"
          className={fieldClassName}
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          required
        />
        <ValidationError
          field="name"
          prefix="Name"
          errors={state.errors}
          className="text-sm text-red-300"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-email" className="text-sm text-foreground">
          Email
        </label>
        <input
          id="contact-email"
          className={fieldClassName}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />
        <ValidationError
          field="email"
          prefix="Email"
          errors={state.errors}
          className="text-sm text-red-300"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-sm text-foreground">
          Message
        </label>
        <textarea
          id="contact-message"
          className={`${fieldClassName} min-h-40 resize-y`}
          name="message"
          placeholder="Tell me a little about what you have in mind."
          required
        />
        <ValidationError
          field="message"
          prefix="Message"
          errors={state.errors}
          className="text-sm text-red-300"
        />
      </div>

      <ValidationError
        errors={state.errors}
        className="text-sm text-red-300"
      />

      <Button type="submit" className="self-start" disabled={state.submitting}>
        {state.submitting ? "SENDING…" : "SEND MESSAGE"}
      </Button>
    </form>
  );
}
