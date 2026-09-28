"use client"
import React, { createContext, useContext, useState } from 'react'

type ClickPos = { x: number; y: number }

type TContext = {
  clickPos: ClickPos | null
  setClickPos: (p: ClickPos) => void
}

const TransitionContext = createContext<TContext | null>(null)

export function useTransition(){
  const ctx = useContext(TransitionContext)
  if(!ctx) throw new Error('useTransition must be used within TransitionProvider')
  return ctx
}

export default function TransitionProvider({ children }: { children: React.ReactNode }){
  const [clickPos, setClickPos] = useState<ClickPos | null>(null)
  const setClickPosSafe = (p: ClickPos) => setClickPos(p)

  return (
    <TransitionContext.Provider value={{ clickPos, setClickPos: setClickPosSafe }}>
      {children}
    </TransitionContext.Provider>
  )
}
