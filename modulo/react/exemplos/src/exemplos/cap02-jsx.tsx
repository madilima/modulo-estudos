// Capítulo 2 — JSX: expressões, atributos, estilos e fragmentos

const usuario = {
  nome: 'Maria',
  cidade: 'São Paulo',
  tecnologias: ['React', 'TypeScript', 'COBOL'],
}

function formatarData(data: Date) {
  return data.toLocaleDateString('pt-BR', { dateStyle: 'long' })
}

// Calculado uma vez, quando o arquivo é carregado. Um componente deve ser
// "puro": chamar new Date() durante a renderização daria um valor diferente
// a cada vez que o React renderizasse (o linter avisa).
const hoje = new Date()
const saudacao = hoje.getHours() < 12 ? 'Bom dia' : 'Boa tarde'

export default function ExemploJsx() {
  // Um componente devolve UM elemento raiz. O fragmento <>...</> agrupa
  // sem criar uma <div> a mais no HTML.
  return (
    <>
      {/* Comentário em JSX fica entre chaves */}
      <h3>
        {saudacao}, {usuario.nome}!
      </h3>

      {/* Qualquer expressão JavaScript vai entre chaves */}
      <p>Hoje é {formatarData(hoje)}.</p>

      {/* class vira className; style recebe um objeto (camelCase) */}
      <p className="destaque" style={{ fontSize: 18, fontWeight: 600 }}>
        Você mora em {usuario.cidade} e estuda {usuario.tecnologias.length}{' '}
        tecnologias: {usuario.tecnologias.join(', ')}.
      </p>

      {/* for vira htmlFor; tags sem conteúdo precisam fechar: <input /> */}
      <label htmlFor="apelido">Apelido</label>
      <input id="apelido" defaultValue="Madu" />
    </>
  )
}
