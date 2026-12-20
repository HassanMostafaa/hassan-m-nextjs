import { ArrowUpRight } from "lucide-motion";
import { Button } from "@/src/base-components/button/Button";

export default function NotFound() {
  return (
    <main className="container flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 py-16 text-center sm:gap-8">
      <p className="text-sm tracking-[0.2em] text-brand">404</p>
      <div className="flex max-w-2xl flex-col items-center gap-4">
        <h1 className="text-3xl leading-tight font-light text-foreground sm:text-5xl">
          This page could not be found.
        </h1>
        <p className="max-w-xl text-base leading-relaxed font-light text-muted sm:text-lg">
          The address may be incorrect, or the page may have moved. You can head
          back home or browse selected work.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          href="/"
          endIcon={<ArrowUpRight trigger="parent-hover" size={16} />}
        >
          BACK HOME
        </Button>
        <Button
          href="/works"
          variant="secondary"
          endIcon={<ArrowUpRight trigger="parent-hover" size={16} />}
        >
          VIEW WORK
        </Button>
      </div>
    </main>
  );
}
