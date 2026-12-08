import { Plus_Jakarta_Sans as Sans, Platypi as Serif } from 'next/font/google';
import localFont from 'next/font/local';

export const sans = Sans({
  style: 'normal',
  variable: '--font-sans',
});

export const serif = Serif({
  style: 'normal',
  variable: '--font-serif',
});


export const local = localFont({
  src: '../public/fonts/albert-sans_normal_400.ttf',
  style: 'normal',
  variable: '--font-local',
});
