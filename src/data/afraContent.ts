/**
 * Short, direct, natural Turkish compliments written in "sen" language.
 * Zero long AI-sounding paragraphs.
 */

export interface PraiseCard {
  number: string;
  label: string;
  headline: string;
  body: string;
  tone: 'violet' | 'blue';
  featured?: boolean;
}

export const AFRA_HIGHLIGHTS: ReadonlyArray<PraiseCard> = [
  {
    number: '01.',
    label: 'Güzelliğin',
    headline: 'Çok aşırı derece güzelsin',
    body: 'Cidden her hâlin ayrı güzel.',
    tone: 'violet',
    featured: true,
  },
  {
    number: '02.',
    label: 'Komikliğin',
    headline: 'Çok komiksin',
    body: 'Tek bir cümlenle güldürüyorsun.',
    tone: 'blue',
  },
  {
    number: '03.',
    label: 'Tatlılığın',
    headline: 'Çok tatlısın',
    body: 'Konuşman da tepkilerin de aşırı tatlı.',
    tone: 'violet',
  },
  {
    number: '04.',
    label: 'Enerjin',
    headline: 'Enerjin çok iyi',
    body: 'Olduğun yerin havası direkt değişiyor.',
    tone: 'blue',
  },
];

export const SKY_WORDS: ReadonlyArray<{
  text: string;
  left: string;
  top: string;
  delay: string;
  rotate: string;
}> = [
  {text: 'Çok güzelsin', left: '7%', top: '28%', delay: '0.08s', rotate: '-6deg'},
  {text: 'Çok komiksin', left: '78%', top: '26%', delay: '0.28s', rotate: '5deg'},
  {text: 'Çok tatlısın', left: '9%', top: '62%', delay: '0.48s', rotate: '4deg'},
  {text: 'Enerjin çok iyi', left: '76%', top: '60%', delay: '0.68s', rotate: '-5deg'},
];
