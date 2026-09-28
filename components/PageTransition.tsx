"use client"
import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useTransition } from './TransitionProvider'

export default function PageTransition({ children }: { children: React.ReactNode }){
  const pathname = usePathname()
  const { clickPos } = useTransition()
  const [origin, setOrigin] = useState<{x:number,y:number}>({ x: 0, y: 0 })

  useEffect(()=>{
    // safe client-only measurements
    const center = { x: window.innerWidth/2, y: window.innerHeight/2 }
    if(clickPos) setOrigin(clickPos)
    else setOrigin(center)
  },[clickPos, pathname])

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.45}} style={{position:'relative'}}>
        {/* mask */}
        <motion.div
          key={pathname + '-mask'}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 0, opacity: 0 }}
          exit={{ scale: 40, opacity: 1 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            left: origin.x,
            top: origin.y,
            width: 80,
            height: 80,
            borderRadius: 9999,
            background: 'radial-gradient(circle at 30% 30%, #FFD400, #FFD400)',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: 60,
          }}
        />

        <div style={{minHeight:'100vh'}}>
          {children}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
