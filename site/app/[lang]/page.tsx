import { notFound } from "next/navigation";
import { connection } from "next/server";
import { HouseFigure } from "@/components/House";
import { OffersChart } from "@/components/OffersChart";
import { PlanFigure } from "@/components/Plan";
import { Shot } from "@/components/Shot";
import { Stage } from "@/components/Stage";
import { Story } from "@/components/Story";
import { content, isLang } from "@/lib/content";
import { links } from "@/lib/env";

function Quantity({ value, unit, text }: { value: string; unit: string; text: string }) {
  return (
    <>
      <p className="flex flex-wrap items-baseline gap-x-3">
        <span className="figure">{value}</span> <span className="text-xl text-ink">{unit}</span>
      </p>
      <p className="lead mt-2">{text}</p>
    </>
  );
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  await connection(); // the CSP nonce needs a fresh render
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = content[lang];
  const { apk, github } = links();

  const download = apk && (
    <a className="btn" href={apk}>{t.download}</a>
  );

  return (
    <Story>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="wrap flex h-20 items-center justify-between">
        <img src="/logo.webp" width={296} height={88} alt={t.brand} className="h-9 w-auto" />
        <nav className="flex items-center gap-6 text-[15px]">
          {github && <a className="quiet" href={github}>GitHub</a>}
          <a className="quiet" href={t.other.href} lang={t.other.lang} hrefLang={t.other.lang}>{t.other.label}</a>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <div className="story wrap">
          <section className="hero" data-scene="hero">
            <h1>
              <span>{t.hero.title[0]}</span> <span>{t.hero.title[1]}</span>
            </h1>
            <p className="lead mt-6 max-w-[34ch]">{t.hero.text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {download}
              <a className="quiet underlined" href="#how">{t.hero.more}</a>
            </div>
            {apk && <p className="small mt-3">{t.downloadNote}</p>}
          </section>

          <Stage t={t} />

          <div className="chapters">
            <section className="chapter" data-scene="problem">
              <div>
                <h2>{t.problem.title}</h2>
                <p className="lead mt-5">{t.problem.text}</p>
              </div>
              <PlanFigure t={t} className="still" />
            </section>

            <section id="how" className="chapter-long">
              <div className="beat" data-scene="problem">
                <h2>{t.how.title}</h2>
                <p className="lead mt-5">{t.how.text}</p>
              </div>
              <ul>
                {t.how.steps.map((s) => (
                  <li key={s.scene} className="beat" data-scene={s.scene}><Quantity {...s} /></li>
                ))}
              </ul>
              <PlanFigure t={t} lit className="still" />
              <div className="beat-shot" data-scene="total">
                <Quantity {...t.how.total} />
                <p className="small mt-4">{t.how.note}</p>
                <Shot name="estimate" lang={lang} alt={t.how.shot} />
              </div>
            </section>

            <section className="chapter-long" data-scene="offers">
              <div className="beat-shot">
                <h2>{t.offers.title}</h2>
                <p className="lead mt-5">{t.offers.text}</p>
                <p className="lead mt-4">{t.offers.verified}</p>
                <svg viewBox="0 0 800 560" aria-hidden="true" className="still"><OffersChart t={t} /></svg>
                <Shot name="offers" lang={lang} alt={t.offers.shot} />
              </div>
            </section>

            <section className="chapter-long" data-scene="build">
              <div className="beat">
                <h2>{t.build.title}</h2>
                <p className="lead mt-5">{t.build.text}</p>
              </div>
              <HouseFigure label={t.plan.house} className="still" />
              <ol>
                {t.build.stages.map((s, i) => (
                  <li key={s.name} className="beat" data-build={i + 1}>
                    <p><span className="figure">{s.percent}</span></p>
                    <h3 className="mt-2">{s.name}</h3>
                  </li>
                ))}
              </ol>
              <div className="beat-shot">
                <p className="lead">{t.build.note}</p>
                <Shot name="progress" lang={lang} alt={t.build.shot} />
              </div>
            </section>

            <section className="chapter" data-scene="end">
              <div>
                <h2>{t.end.title}</h2>
                <p className="lead mt-5">{t.end.text}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {download || <p className="lead">{t.soon}</p>}
                  {github && <a className="quiet underlined" href={github}>{t.github}</a>}
                </div>
                {apk && <p className="small mt-3">{t.downloadNote}</p>}
              </div>
            </section>
          </div>
        </div>

        <section className="also">
          <div className="wrap py-20 lg:py-28">
            <h2>{t.also.title}</h2>
            <dl className="mt-10">
              {t.also.items.map(([name, text]) => (
                <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="wrap small flex flex-wrap justify-between gap-x-10 gap-y-2 py-8">
        <p>{t.footer}</p>
        <p>{t.demo}</p>
      </footer>
    </Story>
  );
}
