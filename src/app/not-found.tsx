import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grid min-h-view place-items-center bg-jungle px-4 py-10 text-center text-ivory">
      <div>
        <p className="font-display text-[clamp(6rem,22vw,18rem)] leading-none font-extralight text-sun">404</p>
        <p className="mt-6 text-lead">This path is lost in the jungle.</p>
        <div className="mt-8 flex justify-center gap-1">
          <Button href="/" variant="light">Back home</Button>
          <Button href="/stay" variant="ghost-light">See the houses</Button>
        </div>
      </div>
    </section>
  );
}
