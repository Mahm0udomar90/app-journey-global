import { useRef, useState } from 'react';
import DownloadDialog from '@/components/DownloadDialog';
import HajjScene from '@/components/HajjScene';
import { hajjText, KINDS, STOPS, type Journey } from '@/lib/hajj';
import type { Lang } from '@/lib/i18n';

const PLAY_URL = `https://play.google.com/store/apps/details?id=com.mahmoud.sukun&referrer=${encodeURIComponent('utm_source=website&utm_campaign=hajj')}`;

const pill = (on: boolean) =>
  `min-h-12 rounded-full border px-6 text-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground ${
    on ? 'border-[#EBCB80] bg-[#EBCB80] text-[#1C1403]' : 'border-[#EBCB80]/35 text-foreground hover:border-[#EBCB80]'
  }`;

/** The journey as a path of stops, beside the place each stop is in */
const HajjJourney = ({ lang }: { lang: Lang }) => {
  const tr = hajjText[lang];
  const [journey, setJourney] = useState<Journey>('umrah');
  const [at, setAt] = useState(2);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const stops = STOPS[journey];
  const stop = stops[at];
  const kind = KINDS.find(({ id }) => id === journey);

  const choose = (next: Journey) => {
    // The types of hajj share their days, so the visitor stays on the same one
    setAt(next === 'umrah' || journey === 'umrah' ? 0 : at);
    setJourney(next);
  };
  const go = (index: number) => {
    setAt(index);
    // On phones the place is above the path, and may be off the screen
    const top = panel.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) panel.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" aria-pressed={journey === 'umrah'} onClick={() => choose('umrah')} className={pill(journey === 'umrah')}>{tr.umrah}</button>
        <button type="button" aria-pressed={journey !== 'umrah'} onClick={() => journey === 'umrah' && choose('tamattu')} className={pill(journey !== 'umrah')}>{tr.hajj}</button>
      </div>
      {kind && (
        <div className="mt-4 text-center">
          <div role="group" aria-label={tr.kind} className="inline-flex rounded-full bg-foreground/[0.07] p-1">
            {KINDS.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === journey}
                onClick={() => choose(id)}
                className={`min-h-11 rounded-full px-5 text-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground ${id === journey ? 'bg-[#EBCB80]/20 font-bold text-[#EBCB80]' : 'text-foreground/80 hover:text-foreground'}`}
              >
                {name[lang]}
              </button>
            ))}
          </div>
          <p className="mt-2 text-lg leading-[1.7] text-foreground/80">{kind.text[lang]}</p>
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:gap-12">
        <div ref={panel} className="scroll-mt-24 overflow-hidden rounded-[28px] border border-[#EBCB80]/40 bg-[#0B1433] lg:sticky lg:top-24">
          <div className="relative aspect-[16/10]"><HajjScene scene={stop.scene} /></div>
          <div className="p-5 sm:p-6">
            <div aria-live="polite">
              <p className="text-lg leading-[1.6] text-[#BFC9DC]">{stop.when[lang]}</p>
              <p className="text-3xl font-bold leading-[1.5] text-[#FFF1C9] sm:text-4xl sm:leading-[1.5]">{stop.title[lang]}</p>
              <p className="mt-1 text-xl leading-[1.8] text-[#F8F2E2]">{stop.text[lang]}</p>
            </div>
            <p className="mt-4 text-base text-[#BFC9DC]">{tr.inApp}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[tr.guide, tr.duas, ...(stop.counter ? [tr.counters[stop.counter]] : [])].map(label => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setOpen(true)}
                  className="min-h-12 rounded-2xl border border-[#EBCB80]/45 bg-[#EBCB80]/10 px-4 text-lg font-bold text-[#EBCB80] transition-colors hover:bg-[#EBCB80]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go((at + 1) % stops.length)}
              className="mt-4 min-h-14 w-full rounded-2xl bg-gradient-to-b from-[#F6DC9A] to-[#DDB45A] px-5 text-xl font-bold text-[#1C1403] transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            >
              {at + 1 < stops.length ? `${tr.next}: ${stops[at + 1].title[lang]}` : tr.again}
            </button>
          </div>
        </div>

        <ol aria-label={tr.path} className="relative">
          {stops.map(({ mark, title, when, text }, i) => {
            const passed = i <= at;
            return (
              <li key={title.en} className="relative pb-2 last:pb-0">
                {i + 1 < stops.length && <span aria-hidden="true" className={`absolute bottom-0 start-[27px] top-8 w-0.5 ${i < at ? 'bg-[#EBCB80]' : 'bg-[#EBCB80]/20'}`} />}
                <button
                  type="button"
                  aria-current={i === at ? 'step' : undefined}
                  onClick={() => go(i)}
                  className={`relative flex w-full items-start gap-4 rounded-2xl p-2 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground ${i === at ? 'bg-[#EBCB80]/10' : 'hover:bg-foreground/[0.05]'}`}
                >
                  <span aria-hidden="true" className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 font-sans text-base font-bold ${passed ? 'border-[#EBCB80] bg-[#EBCB80] text-[#1C1403]' : 'border-[#EBCB80]/50 bg-background text-[#EBCB80]'}`}>{mark}</span>
                  <span className="min-w-0">
                    <span className={`block text-xl font-bold leading-[1.6] ${i === at ? 'text-[#EBCB80]' : 'text-foreground'}`}>{title[lang]}</span>
                    <span className="block text-base leading-[1.7] text-foreground/75">{when[lang]}</span>
                    {i !== at && <span className="sr-only">{text[lang]}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-[1.8] text-foreground/75">{tr.note}</p>

      <DownloadDialog
        lang={lang}
        open={open}
        onOpenChange={setOpen}
        playUrl={PLAY_URL}
        title={tr.dialogTitle}
        text={tr.dialogText}
        emblem={<div className="relative mx-auto mb-4 aspect-[2/1] w-4/5 overflow-hidden rounded-2xl"><HajjScene scene="haram" /></div>}
      />
    </div>
  );
};

export default HajjJourney;
