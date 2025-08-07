"use client"
import { useTemas } from '.././context/TemasContext'
import Link from 'next/link'

export default function PaginaInteresantes() {
  const { temas } = useTemas()
  const interesantes = temas.filter(t => t.interesante);

  return (
    <div>
      <h2>Pantalla Interesantes</h2>
      {interesantes.map((tema) => (
        <div key={tema.id}>
          <button style={{
            backgroundColor: '#ffe7a3',
            padding: '8px 20px',
            border: '1px solid #ccc',
            marginBottom: '10px'
          }}>
            {tema.titulo}
          </button>
        </div>
      ))}

      <Link href="/">
        <button style={{
          marginTop: '20px',
          backgroundColor: '#e4edff',
          border: '1px solid #aac',
          padding: '10px'
        }}>
          Volver
        </button>
      </Link>
    </div>
  )
}