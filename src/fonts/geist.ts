import {Geist as GeistSans, Geist_Mono as GeistMono} from 'next/font/google'

const mono = GeistMono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const sans = GeistSans({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const Geist = {
  mono,
  sans,
}

export default Geist
