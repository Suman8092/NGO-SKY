import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="foundation-hero bg-paper text-ink">
      <div className="page-shell grid gap-8 pb-10 pt-28 sm:pt-36 lg:grid-cols-[.86fr_1.14fr] lg:items-stretch lg:gap-14 lg:pb-16 lg:pt-40">
        <div className="flex flex-col justify-center py-5 lg:py-12">
          <p className="eyebrow">Community-led change</p>
          <h1 className="foundation-display mt-7 text-[clamp(2.8rem,5.6vw,5.6rem)] leading-[1.03] tracking-[-0.045em]">
            Hope should not wait.{" "}
            <span className="block italic text-forest">It should arrive.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-ink/75 lg:text-lg">
            Empowering grassroots community leadership across education,
            sustainable livelihoods, clean water, and local ecosystems.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="/donate" className="button-primary">
              Support our work{" "}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <Link href="/contact" className="button-secondary">
              Contact the team
            </Link>
          </div>
          <a
            href="#impact"
            className="mt-10 inline-flex w-fit items-center gap-2 border-t border-ink/15 pt-4 text-xs font-semibold uppercase tracking-widest text-ink/70"
          >
            <ArrowDown className="size-4" aria-hidden="true" /> Explore our
            impact
          </a>
        </div>
        <figure className="relative min-h-[360px] overflow-hidden bg-mist lg:min-h-[580px]">
          <Image
            src="/images/hero-community.png"
            alt="People working together outdoors"
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover object-[63%_50%]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-[#10233d]/90 px-5 py-4 text-xs font-medium leading-5 text-white sm:px-7">
            <ShieldCheck
              className="size-5 shrink-0 text-[#f2ae47]"
              aria-hidden="true"
            />
            Community leadership · Verified field logs · Statutory 80G tax
            benefits
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
