/**
 * All meme / flavor lines in one place — add more freely.
 * `en` = English, `ur` = Roman Urdu (default UI language).
 */

export type MemeLine = { en: string; ur: string }

export const NEAR_MISS: MemeLine[] = [
  { en: 'Party going on!', ur: 'Pawri ho rahi hai!' },
  { en: 'Survived, bro!', ur: 'Bach gaya bhai!' },
  { en: 'Knees shaking!', ur: 'Kanpen tang rahi hain!' },
  { en: 'Close one!', ur: 'Bas thora sa reh gaya!' },
  { en: 'Side please!', ur: 'Bhai side do!' },
]

export const RARE_POPUPS: MemeLine[] = [
  { en: 'Cyber Petroleum!', ur: 'Cyber Petroleum!' },
  { en: 'Look but with love', ur: 'Dekh magar pyar se' },
]

export const GAME_OVER_LINES: MemeLine[] = [
  { en: "Don't tell Mom", ur: 'Ammi ko mat batana' },
  { en: 'Bike installment still due', ur: 'Bike ki kist abhi baqi thi' },
  { en: 'Helmet from tomorrow, for sure', ur: 'Kal se helmet pakka' },
  { en: 'This bike is sold, government!', ur: 'Yeh bik gayi hai gormint!' },
  { en: 'Challan waiting at home', ur: 'Ghar pe chalan wait kar raha hai' },
  { en: 'Mechanic will laugh', ur: 'Mistri hasega' },
]

export const HORN_REACT_MOVE: MemeLine[] = [
  { en: 'Side, brother!', ur: 'Bhai side do!' },
  { en: 'Okay okay!', ur: 'Theek hai bhai!' },
  { en: 'Coming!', ur: 'Aa raha hun!' },
]

export const HORN_REACT_BACK: MemeLine[] = [
  { en: 'YOU side!', ur: 'TU side kar!' },
  { en: 'Horn king!', ur: 'Horn ka badshah!' },
  { en: '*LOUDER*', ur: '*AUR ZOR SE*' },
]

export const NAKA_BANNER: MemeLine = {
  en: 'CHECKPOINT AHEAD!',
  ur: 'NAKA AHEAD!',
}

export const NAKA_CHOICES = {
  papers: { en: 'Show papers', ur: 'Kaghaz dikhao' },
  chai: { en: 'Chai pani?', ur: 'Chai pani?' },
  run: { en: 'RUN!', ur: 'Bhaago!' },
} as const

export const CHASE_ESCAPE: MemeLine = {
  en: 'Cops left behind!',
  ur: 'Mamay peeche reh gaye!',
}

export const CHALAN: MemeLine = {
  en: 'TICKET!',
  ur: 'CHALAN!',
}

export const POLICE_CATCH: MemeLine = {
  en: 'This bike is sold, government!',
  ur: 'Yeh bik gayi hai gormint!',
}

export const POYON_OIL: MemeLine = {
  en: 'Third gear boom, fourth gear gone!',
  ur: 'Teesri main dhum, chothi main gum!',
}

export const POYON_GUM: MemeLine = {
  en: '...gone!',
  ur: '...gum!',
}

export const PETROL_PRICE: MemeLine = {
  en: 'Petrol got expensive again!',
  ur: 'Petrol phir mehnga ho gaya!',
}

export const ONE_WHEEL: MemeLine = {
  en: 'Third gear boom!',
  ur: 'Teesri main dhum!',
}

export const LOAD_SHEDDING: MemeLine = {
  en: 'Power cut!',
  ur: 'Load shedding!' ,
}

export const EID_MODE: MemeLine = {
  en: 'Eid mode — watch the goats!',
  ur: 'Eid mode — bakray sambhalo!',
}

export const HORN_ADDICT: MemeLine = {
  en: 'Horn Addict!',
  ur: 'Horn Addict!',
}

export const HELMET_PASS: MemeLine = {
  en: 'Helmet on — free pass!',
  ur: 'Helmet lagi hai — free pass!',
}

export const TRUCK_ART: MemeLine[] = [
  { en: 'Look but with love', ur: 'Dekh magar pyar se' },
  { en: 'Mother trucker', ur: 'Maa ka dua' },
  { en: 'Slow and fancy', ur: 'Aista aista' },
]

export function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!
}

export function localize(line: MemeLine, lang: 'en' | 'ur'): string {
  return lang === 'en' ? line.en : line.ur
}
