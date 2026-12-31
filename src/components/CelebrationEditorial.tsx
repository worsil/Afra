import {AFRA_HIGHLIGHTS} from '../data/afraContent';

/**
 * Short, punchy praise cards for Afra — zero long paragraphs.
 */
export function CelebrationEditorial() {
  const [beautyCard, ...otherCards] = AFRA_HIGHLIGHTS;

  return (
    <section
      id="afra"
      aria-labelledby="highlights-heading"
      className="mx-auto w-full max-w-5xl scroll-mt-24 px-6 py-16 sm:py-20"
    >
      <div className="mb-10 text-center">
        <h2
          id="highlights-heading"
          className="font-serif text-3xl font-medium text-[#F1F5FF] sm:text-5xl [text-wrap:balance]"
        >
          Söylemeden geçmeyeyim
        </h2>
      </div>

      {/* Featured #1 Card: Güzelliğin */}
      <article className="mb-6 rounded-2xl border border-[#A78BFA]/40 bg-gradient-to-br from-[#1B1742]/92 via-[#131936]/92 to-[#13244D]/92 p-8 text-center shadow-[0_24px_60px_rgba(124,58,237,0.18)] sm:p-12">
        <p className="tabular-lining text-xs tracking-[0.14em] text-[#C4B5FD]">
          {beautyCard.number} <span aria-hidden="true">·</span> {beautyCard.label}
        </p>
        <h3 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#F1F5FF] sm:text-5xl [text-wrap:balance]">
          {beautyCard.headline}
        </h3>
        <p className="mx-auto mt-3 text-[15.5px] text-[#D7E0FF]">
          {beautyCard.body}
        </p>
      </article>

      {/* Komikliğin · Tatlılığın · Enerjin */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {otherCards.map((card) => {
          const accent =
            card.tone === 'violet' ? 'text-[#C4B5FD]' : 'text-[#93C5FD]';
          const border =
            card.tone === 'violet'
              ? 'border-[#A78BFA]/22 hover:border-[#A78BFA]/50'
              : 'border-[#60A5FA]/22 hover:border-[#60A5FA]/50';

          return (
            <article
              key={card.number}
              className={`flex flex-col items-center rounded-2xl border bg-[#11162E]/82 px-7 py-9 text-center transition-all duration-200 hover:-translate-y-1 ${border}`}
            >
              <p className={`tabular-lining text-xs tracking-[0.14em] ${accent}`}>
                {card.number} <span aria-hidden="true">·</span> {card.label}
              </p>
              <h3 className="mt-3 font-serif text-3xl font-medium leading-snug text-[#F1F5FF]">
                {card.headline}
              </h3>
              <p className="mt-2.5 text-[14.5px] text-[#C7D2F0]">
                {card.body}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
