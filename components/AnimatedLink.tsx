"use client"
import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTransition } from './TransitionProvider'

export default function AnimatedLink({ href, children, className }: { href: string, children: React.ReactNode, className?: string }){
  const router = useRouter()
  const { setClickPos } = useTransition()

  function handleClick(e: React.MouseEvent){
    e.preventDefault()
    const rect = { x: e.clientX, y: e.clientY }
    setClickPos(rect)
    // small delay to allow mask origin to register
    setTimeout(()=> router.push(href), 60)
  }

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}
