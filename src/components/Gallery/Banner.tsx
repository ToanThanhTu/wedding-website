'use client'

import {cn} from '@components/lib/utils'
import alexBrush from '@fonts/alexBrush'
import {useMediaQuery} from '@hooks/useMediaQuery'
import {motion} from 'motion/react'

export default function GalleryBanner() {
  const isLg = useMediaQuery('lg')
  const isXl = useMediaQuery('xl')

  return (
    <section className={cn('flex flex-col gap-4 pt-40 pb-28', 'lg:pt-48')}>
      {/* Heading with Corner Brackets */}
      <div
        className={cn(
          'relative mx-auto px-16 py-8',
          'md:px-28 md:py-16',
          'lg:px-40 lg:py-24',
          'xl:px-52 xl:py-32',
        )}
      >
        {/* Top Left Corner */}
        <motion.div
          className="absolute top-0 left-0 h-8 w-8 border-t border-l border-black"
          initial={{scaleX: 0, scaleY: 0}}
          whileInView={{scaleX: 1, scaleY: 1}}
          viewport={{once: true, amount: 0.8}}
          transition={{duration: 0.6, ease: 'easeOut'}}
          style={{transformOrigin: 'top left'}}
        />

        {/* Top Right Corner */}
        <motion.div
          className="absolute top-0 right-0 h-8 w-8 border-t border-r border-black"
          initial={{scaleX: 0, scaleY: 0}}
          whileInView={{scaleX: 1, scaleY: 1}}
          viewport={{once: true, amount: 0.8}}
          transition={{duration: 0.6, ease: 'easeOut', delay: 0.1}}
          style={{transformOrigin: 'top right'}}
        />

        {/* Bottom Left Corner */}
        <motion.div
          className="absolute bottom-0 left-0 h-8 w-8 border-b border-l border-black"
          initial={{scaleX: 0, scaleY: 0}}
          whileInView={{scaleX: 1, scaleY: 1}}
          viewport={{once: true, amount: 0.8}}
          transition={{duration: 0.6, ease: 'easeOut', delay: 0.2}}
          style={{transformOrigin: 'bottom left'}}
        />

        {/* Bottom Right Corner */}
        <motion.div
          className="absolute right-0 bottom-0 h-8 w-8 border-r border-b border-black"
          initial={{scaleX: 0, scaleY: 0}}
          whileInView={{scaleX: 1, scaleY: 1}}
          viewport={{once: true, amount: 0.8}}
          transition={{duration: 0.6, ease: 'easeOut', delay: 0.3}}
          style={{transformOrigin: 'bottom right'}}
        />

        {/* Heading Text */}
        <motion.h1
          className="flex flex-col items-center justify-center gap-2"
          initial={{opacity: 0}}
          whileInView={{opacity: 1}}
          viewport={{once: true, amount: 0.8}}
          transition={{duration: 0.6, ease: 'easeOut'}}
        >
          <motion.span
            className={cn(
              `${alexBrush.className} text-2xl text-emerald-900`,
              'md:text-3xl',
              'xl:text-4xl',
            )}
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.8}}
            transition={{duration: 0.7, ease: 'easeOut', delay: 0.1}}
          >
            Our
          </motion.span>
          <motion.span
            className={cn('text-4xl uppercase', 'md:text-5xl', 'xl:text-6xl')}
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.8}}
            transition={{duration: 0.7, ease: 'easeOut', delay: 0.25}}
          >
            Photos
          </motion.span>
          <motion.span
            className={cn(`${alexBrush.className} text-xl italic`, 'md:text-2xl', 'xl:text-3xl')}
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.8}}
            transition={{duration: 0.7, ease: 'easeOut', delay: 0.4}}
          >
            Gallery
          </motion.span>
        </motion.h1>
      </div>

      {/* Decorative Elements Below Heading */}
      <div className="flex flex-col items-center gap-3">
        {/* Top Dot */}
        <motion.div
          className="h-1 w-1 rounded-full bg-black"
          initial={{opacity: 0, scale: 0}}
          whileInView={{opacity: 1, scale: 1}}
          viewport={{once: true, amount: 0.8}}
          transition={{duration: 0.5, ease: 'easeOut', delay: 0.4}}
        />

        {/* Central Vertical Line */}
        <motion.div
          className="w-px bg-black"
          initial={{height: 0}}
          whileInView={{height: isXl ? 100 : isLg ? 80 : 60}}
          viewport={{once: true, amount: 0.8}}
          transition={{duration: 0.8, ease: 'easeOut', delay: 0.5}}
        />

        {/* Bottom Dot */}
        <motion.div
          className="h-1 w-1 rounded-full bg-black"
          initial={{opacity: 0, scale: 0}}
          whileInView={{opacity: 1, scale: 1}}
          viewport={{once: true, amount: 0.8}}
          transition={{duration: 0.5, ease: 'easeOut', delay: 0.6}}
        />

        {/* Staggered Horizontal Lines */}
        <div className="mt-2 flex flex-col items-center gap-2">
          <motion.div
            className="h-px bg-black"
            initial={{width: 0}}
            whileInView={{width: 60}}
            viewport={{once: true, amount: 0.8}}
            transition={{duration: 0.8, ease: 'easeOut', delay: 0.7}}
          />
          <motion.div
            className="h-px bg-black"
            initial={{width: 0}}
            whileInView={{width: 40}}
            viewport={{once: true, amount: 0.8}}
            transition={{duration: 0.8, ease: 'easeOut', delay: 0.85}}
          />
          <motion.div
            className="h-px bg-black"
            initial={{width: 0}}
            whileInView={{width: 20}}
            viewport={{once: true, amount: 0.8}}
            transition={{duration: 0.8, ease: 'easeOut', delay: 1}}
          />
        </div>
      </div>
    </section>
  )
}
