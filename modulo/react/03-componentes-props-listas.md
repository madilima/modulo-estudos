# 3. Componentes, props, listas e renderização condicional

## Componentes

Um componente é uma **função que devolve JSX**.

```tsx
export function Etiqueta() {
  return <span className="etiqueta">novo</span>
}
```

| Regra | Por quê |
|---|---|
| Nome começa com **maiúscula** (`Etiqueta`) | `<etiqueta>` seria entendido como tag HTML |
| Um componente por responsabilidade | Fica fácil de ler, testar e reaproveitar |
| Nunca declare um componente **dentro** de outro | A cada renderização ele seria "outro" componente e perderia o estado |
| Deve ser **puro** | Mesmas props e estado → mesmo resultado. Nada de mudar variáveis de fora durante a renderização |

`export default` (um por arquivo) ou `export function` (vários por arquivo) funcionam. Muitos times preferem exportações nomeadas: o nome fica igual em todo lugar que importa.

---

## Props: os "parâmetros" do componente

```tsx
type EtiquetaProps = { texto: string; cor?: 'verde' | 'cinza' }

function Etiqueta({ texto, cor = 'cinza' }: EtiquetaProps) {
  return <span className={`etiqueta etiqueta-${cor}`}>{texto}</span>
}

// uso:
<Etiqueta texto="concluído" cor="verde" />
<Etiqueta texto="em andamento" />
```

- Props vão **de cima para baixo** (do pai para o filho).
- São **somente leitura**: o filho nunca altera uma prop. Para "conversar" com o pai, o pai passa uma **função** como prop (`onFechar`, `onMudar`), e o filho a chama.
- Textos vão entre aspas (`texto="oi"`); qualquer outra coisa vai entre chaves (`quantidade={3}`, `ativo={true}`, `onClick={fn}`).

### `children`: o conteúdo entre as tags

```tsx
function Cartao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="cartao">
      <h3>{titulo}</h3>
      {children}
    </section>
  )
}

<Cartao titulo="Resumo">
  <p>Qualquer coisa aqui dentro vira o children</p>
</Cartao>
```

Isso é **composição**: em vez de criar `CartaoComLista`, `CartaoComGrafico`, `CartaoComTabela`..., você cria um `Cartao` genérico e "encaixa" o conteúdo. É o principal jeito de reaproveitar código em React.

---

## Renderização condicional

```tsx
// 1) if antes do return (bom para "telas inteiras" diferentes)
if (carregando) return <p>Carregando…</p>
if (itens.length === 0) return <p>Nada por aqui.</p>

// 2) Ternário: uma coisa OU outra
{curso.concluido ? <Etiqueta texto="concluído" cor="verde" /> : <Etiqueta texto="em andamento" />}

// 3) &&: mostra só se for verdadeiro
{curso.nivel === 'avançado' && <strong>⭐ avançado</strong>}

// 4) Esconder: devolver null
if (!visivel) return null
```

> ⚠️ **A armadilha do zero:** `{mensagens.length && <Aviso />}` mostra um **"0"** na tela quando a lista está vazia, porque `0 && x` vale `0` e o React renderiza números. Use uma comparação: `{mensagens.length > 0 && <Aviso />}`.

---

## Listas e a prop `key`

```tsx
<ul>
  {cursos.map((curso) => (
    <ItemCurso key={curso.id} curso={curso} />
  ))}
</ul>
```

A `key` diz ao React **qual item é qual** entre uma renderização e outra. Com ela, ao inserir, remover ou reordenar, o React mexe só no item certo e preserva o estado de cada um.

| Boa key | Má key |
|---|---|
| `id` vindo do banco ou da API | O **índice** do array (`key={i}`), se a lista pode mudar de ordem ou ter itens removidos |
| `crypto.randomUUID()` gerado **ao criar** o item | `Math.random()` na renderização (muda toda vez) |
| Um texto único e estável (ex.: a sigla da UF) | Um texto que se repete |

A key só precisa ser única **entre irmãos** da mesma lista, e não é recebida como prop pelo componente.

> 💡 A `key` também serve para **zerar** um componente de propósito: quando ela muda, o React descarta o componente antigo e cria um novo, com estado novo. O app de exemplos usa isso para limpar o estado ao trocar de exemplo, e o Projeto 1 usa para recarregar o formulário ao editar outra transação.

---

## Pensando em componentes

Diante de um layout, o processo é:

1. **Desenhe caixas** em volta de cada parte da tela e dê nomes (`Cabecalho`, `Filtros`, `ListaTransacoes`, `ItemTransacao`, `Resumo`).
2. Monte a **hierarquia** (quem fica dentro de quem).
3. Faça uma versão **estática** só com props, sem estado.
4. Descubra o **estado mínimo** (o que muda com o tempo e não pode ser calculado a partir de outra coisa).
5. Decida **onde** o estado mora (o ancestral comum de quem precisa dele) e passe para baixo.

Os passos 4 e 5 são o assunto do [capítulo 4](04-estado-eventos-formularios.md).

---

## Exemplo completo

[exemplos/src/exemplos/cap03-componentes.tsx](exemplos/src/exemplos/cap03-componentes.tsx) junta tudo: `Cartao` com `children`, `Etiqueta` com prop opcional, `ItemCurso`, lista com `key`, ternário, `&&` e valores calculados com `filter` e `reduce`:

```tsx
export default function ExemploComponentes() {
  const concluidos = cursos.filter((curso) => curso.concluido)
  const totalHoras = cursos.reduce((soma, curso) => soma + curso.horas, 0)

  return (
    <>
      <Cartao titulo="Meus cursos">
        <ul>
          {cursos.map((curso) => (
            <ItemCurso key={curso.id} curso={curso} />
          ))}
        </ul>
      </Cartao>
      <Cartao titulo="Resumo">
        <p>{concluidos.length} de {cursos.length} concluídos · {totalHoras} horas no total</p>
      </Cartao>
    </>
  )
}
```

---

## Exercícios

1. Crie um componente `Avatar` que recebe `nome` e `foto?`. Sem foto, ele mostra as iniciais do nome num círculo.
2. O que aparece na tela com `{0 && <p>Oi</p>}`? E com `{false && <p>Oi</p>}`?
3. Por que usar o índice como `key` numa lista em que você remove itens pode dar problema?
4. Transforme este trecho num componente `Alerta` reaproveitável, com `tipo` (`'sucesso' | 'erro'`) e `children`: `<div className="alerta alerta-erro"><strong>Atenção:</strong> senha incorreta</div>`.
5. No `cap03-componentes.tsx`, acrescente um filtro de nível (básico/intermediário/avançado) mostrando só os cursos do nível escolhido. Que informação vira estado?

<details>
<summary>Ver respostas</summary>

1. ```tsx
   function Avatar({ nome, foto }: { nome: string; foto?: string }) {
     if (foto) return <img src={foto} alt={nome} className="avatar" />
     const iniciais = nome.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()
     return <span className="avatar" aria-label={nome}>{iniciais}</span>
   }
   ```
2. Com `0`, aparece **0** na tela. Com `false`, não aparece nada (o React ignora `false`, `null`, `undefined` e `true`).
3. Ao remover o item 2, o item que era 3 passa a ter índice 2. O React acha que é o mesmo componente e reaproveita o estado errado (por exemplo, um campo de texto digitado "pula" para outro item).
4. ```tsx
   function Alerta({ tipo, children }: { tipo: 'sucesso' | 'erro'; children: ReactNode }) {
     return (
       <div className={`alerta alerta-${tipo}`} role="alert">
         <strong>{tipo === 'erro' ? 'Atenção:' : 'Pronto:'}</strong> {children}
       </div>
     )
   }
   ```
5. Só o **nível escolhido** vira estado (`useState<Nivel | 'todos'>('todos')`). A lista filtrada é **calculada** a partir dele: `const visiveis = nivel === 'todos' ? cursos : cursos.filter(c => c.nivel === nivel)`.

</details>

---

⬅️ Anterior: [2. Ambiente, JSX e TypeScript](02-ambiente-jsx-typescript.md) · ➡️ Próximo: [4. Estado, eventos e formulários](04-estado-eventos-formularios.md)
