"use client"
import { motion } from 'framer-motion'
import AnimatedLink from '../../components/AnimatedLink'

export default function ContactPage(){
  return (
    <main className="min-h-screen flex items-center justify-center">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="container px-6 text-center">
        <h1 className="text-6xl font-extrabold">Contact</h1>
        <p className="mt-6 text-white/80">Want to work together? Reach me at agrawalmeet659@gmail.com</p>
        <div className="mt-8">
          <AnimatedLink href="/" className="px-4 py-2 bg-brand-yellow text-black rounded">Back Home</AnimatedLink>
        </div>
      </motion.div>
    </main>
  )
}
