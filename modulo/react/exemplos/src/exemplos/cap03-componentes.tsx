// Capítulo 3 — Componentes, props, children, listas com key e renderização condicional
import type { ReactNode } from 'react'

type Nivel = 'básico' | 'intermediário' | 'avançado'

type Curso = {
  id: number
  titulo: string
  horas: number
  concluido: boolean
  nivel: Nivel
}

const cursos: Curso[] = [
  { id: 1, titulo: 'HTML e CSS', horas: 20, concluido: true, nivel: 'básico' },
  { id: 2, titulo: 'JavaScript', horas: 40, concluido: true, nivel: 'básico' },
  { id: 3, titulo: 'React', horas: 35, concluido: false, nivel: 'intermediário' },
  { id: 4, titulo: 'Next.js', horas: 30, concluido: false, nivel: 'avançado' },
]

// children = o que vier ENTRE as tags <Cartao>...</Cartao>
function Cartao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="cartao">
      <h3>{titulo}</h3>
      {children}
    </section>
  )
}

// Prop opcional (cor?) com valor padrão
type EtiquetaProps = { texto: string; cor?: 'verde' | 'cinza' }

function Etiqueta({ texto, cor = 'cinza' }: EtiquetaProps) {
  return <span className={`etiqueta etiqueta-${cor}`}>{texto}</span>
}

function ItemCurso({ curso }: { curso: Curso }) {
  return (
    <li>
      {curso.titulo} ({curso.horas}h){' '}
      {/* ternário: escolhe entre duas opções */}
      {curso.concluido ? (
        <Etiqueta texto="concluído" cor="verde" />
      ) : (
        <Etiqueta texto="em andamento" />
      )}
      {/* &&: mostra só quando a condição é verdadeira */}
      {curso.nivel === 'avançado' && <strong> ⭐ avançado</strong>}
    </li>
  )
}

export default function ExemploComponentes() {
  const concluidos = cursos.filter((curso) => curso.concluido)
  const totalHoras = cursos.reduce((soma, curso) => soma + curso.horas, 0)

  return (
    <>
      <Cartao titulo="Meus cursos">
        <ul>
          {/* key: identidade estável de cada item (use o id, não o índice) */}
          {cursos.map((curso) => (
            <ItemCurso key={curso.id} curso={curso} />
          ))}
        </ul>
      </Cartao>

      <Cartao titulo="Resumo">
        <p>
          {concluidos.length} de {cursos.length} concluídos · {totalHoras} horas
          no total
        </p>
        {concluidos.length === cursos.length ? (
          <p>Parabéns, terminou tudo! 🎉</p>
        ) : (
          <p>Faltam {cursos.length - concluidos.length} cursos.</p>
        )}
      </Cartao>
    </>
  )
}
