"use client"
import { motion } from 'framer-motion'
import Link from 'next/link'
import { projects } from '../../data/projects'

const CASE_STUDIES = new Set(['maha-royal', 'nuvano', 'servirx'])

export default function WorkPage(){
  return (
    <main className="min-h-screen py-28">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="container px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-yellow">Selected work</p>
          <h1 className="mt-4 text-5xl md:text-6xl font-extrabold tracking-[-0.05em]">Projects</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              href={CASE_STUDIES.has(project.slug) ? `/work/${project.slug}` : project.url || `/work/${project.slug}`}
              target={CASE_STUDIES.has(project.slug) ? undefined : '_blank'}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-brand-yellow/30"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accent || 'from-yellow-400/10 via-transparent to-transparent'}`} />
              <div className="relative">
                <div className="flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-white/55">
                  <span>{index + 1 < 10 ? `0${index + 1}` : index + 1}</span>
                  <span>{project.category}</span>
                </div>
                <h2 className="mt-6 text-2xl font-semibold leading-tight">{project.title}</h2>
                <p className="mt-4 text-white/70 leading-relaxed">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {(project.technologies || []).slice(0, 3).map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-white/70">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 text-sm text-brand-yellow">View project →</div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/" className="px-4 py-2 bg-brand-yellow text-black rounded">Back Home</Link>
        </div>
      </motion.div>
    </main>
  )
}
