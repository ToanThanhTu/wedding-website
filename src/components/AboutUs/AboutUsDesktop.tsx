'use client'

import Image from 'next/image'
import {motion} from 'motion/react'
import alexBrush from '@fonts/alexBrush'
import {cn} from '@components/lib/utils'
import aboutUsData from '../../data/about-us'

interface PersonInfoProps {
  name: string
  role: string
  parents: string
  instagramUrl: string
  align: 'left' | 'right'
  delay?: number
  nameFontSize?: string
}

function PersonInfo({
  name,
  role,
  parents,
  instagramUrl,
  align,
  delay = 0,
  nameFontSize,
}: PersonInfoProps) {
  const isGroom = role.toLowerCase().includes('groom')
  const relationLabel = isGroom ? 'Son of' : 'Daughter of'
  const alignClass = align === 'left' ? 'items-start text-left' : 'items-end text-right'
  const slideDirection = align === 'left' ? -40 : 40

  return (
    <div className={cn('relative z-10 flex flex-col gap-4 text-white', alignClass)}>
      <motion.p
        className="text-base uppercase"
        initial={{opacity: 0, x: slideDirection}}
        whileInView={{opacity: 1, x: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.8, ease: 'easeOut', delay}}
      >
        {role}
      </motion.p>

      <motion.h2
        className={cn(alexBrush.className, nameFontSize || 'text-5xl xl:text-7xl')}
        initial={{opacity: 0, x: slideDirection}}
        whileInView={{opacity: 1, x: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.8, ease: 'easeOut', delay: delay + 0.2}}
      >
        {name}
      </motion.h2>

      {/* Relation label with decorative line */}
      <div
        className={cn('flex w-full items-center gap-4', align === 'right' && 'flex-row-reverse')}
      >
        <motion.span
          className="text-xl italic"
          initial={{opacity: 0, x: slideDirection}}
          whileInView={{opacity: 1, x: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut', delay: delay + 0.3}}
        >
          {relationLabel}
        </motion.span>
        <motion.div
          className={cn(
            'h-px flex-1 bg-white/60',
            align === 'left' ? 'origin-left' : 'origin-right',
          )}
          initial={{scaleX: 0}}
          whileInView={{scaleX: 1}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.8, ease: 'easeOut', delay: delay + 0.6}}
        />
      </div>

      <motion.p
        className="text-base"
        initial={{opacity: 0, x: slideDirection}}
        whileInView={{opacity: 1, x: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.8, ease: 'easeOut', delay: delay + 0.4}}
      >
        {parents}
      </motion.p>

      <motion.a
        href={`https://www.instagram.com/${instagramUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 flex items-center gap-2 rounded-full bg-gray-300 px-4 py-2 text-base text-black transition-all duration-200 hover:bg-white hover:shadow-lg"
        initial={{opacity: 0}}
        whileInView={{opacity: 1}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.8, ease: 'easeOut', delay: delay + 0.6}}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
        {instagramUrl}
      </motion.a>
    </div>
  )
}

export default function AboutUsDesktop() {
  const {groom, bride} = aboutUsData

  return (
    <article className="relative flex min-h-screen snap-start">
      {/* Background Image */}
      <Image
        src="/about-us/together.webp"
        alt="Together"
        fill
        className="object-cover object-left"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content - Two columns */}
      <div
        className={cn(
          'relative z-10 flex w-full items-end justify-between px-20 pb-40',
          '2xl:px-40',
        )}
      >
        {/* Bride - Left side */}
        <div className={cn('max-w-md')}>
          <PersonInfo
            name={bride.name}
            role={bride.role}
            parents={bride.parents}
            instagramUrl={bride.instagramUrl}
            align="left"
            delay={0}
            nameFontSize="text-3xl xl:text-5xl"
          />
        </div>

        {/* Groom - Right side, positioned up and left */}
        <div className={cn('max-w-md')}>
          <PersonInfo
            name={groom.name}
            role={groom.role}
            parents={groom.parents}
            instagramUrl={groom.instagramUrl}
            align="right"
            delay={0.3}
            nameFontSize="text-4xl xl:text-6xl"
          />
        </div>
      </div>
    </article>
  )
}
