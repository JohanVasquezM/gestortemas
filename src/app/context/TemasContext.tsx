"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export type Tema = {
  id: number
  titulo: string
  interesante: boolean
};

type TemasContextType = {
  temas: Tema[]
  alternarInteresante: (id: number) => void
}

const TemasContext = createContext<TemasContextType | undefined>(undefined)

export const TemasProvider = ({ children }: { children: ReactNode }) => {
  const [temas, setTemas] = useState<Tema[]>([])

  useEffect(() => {
    const temasIniciales: Tema[] = Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      titulo: `Tema ${i + 1}`,
      interesante: false,
    }))
    setTemas(temasIniciales)
  }, [])

  const alternarInteresante = (id: number) => {
    setTemas((prev) =>
      prev.map((tema) =>
        tema.id === id ? { ...tema, interesante: !tema.interesante } : tema
      )
    )
  }

  return (
    <TemasContext.Provider value={{ temas, alternarInteresante }}>
      {children}
    </TemasContext.Provider>
  )
}

export const useTemas = () => {
  const context = useContext(TemasContext)
  if (!context) {
    throw new Error("useTemas debe usarse dentro de TemasProvider")
  }
  return context
}