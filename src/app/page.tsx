"use client"
import { useTemas } from './context/TemasContext'
import Link from 'next/link'

export default function PaginaPrincipal() {
  const { temas, alternarInteresante } = useTemas()

  return (
    <div>
      <h2>Pantalla Principal</h2>
      {temas.map((tema) => (
        <div key={tema.id} style={{
          display: 'flex',
          marginBottom: '10px',
          alignItems: 'center'
        }}>
          <button style={{
            backgroundColor: tema.interesante ? '#ffe7a3' : '#eee',
            padding: '8px 20px',
            border: '1px solid #ccc',
            marginRight: '10px'
          }}>
            {tema.titulo}
          </button>
          <button
            onClick={() => alternarInteresante(tema.id)}
            style={{
              backgroundColor: '#e4edff',
              border: '1px solid #aac',
              padding: '8px',
              cursor: 'pointer'
            }}
          >
            Interesante
          </button>
        </div>
      ))}

      <Link href="/interesantes">
        <button style={{
          marginTop: '20px',
          backgroundColor: '#e4edff',
          border: '1px solid #aac',
          padding: '10px'
        }}>
          Visualizar temas interesantes
        </button>
      </Link>
    </div>
  )
}
