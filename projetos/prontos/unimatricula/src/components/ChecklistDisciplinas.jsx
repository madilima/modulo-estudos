// Lista de disciplinas com checkbox (pré-requisitos, habilitações do professor, disciplinas concluídas).
export default function ChecklistDisciplinas({ id, disciplinas, selecionadas, aoAlternar, ignorarId }) {
  const opcoes = disciplinas.filter((d) => d.id !== ignorarId)

  return (
    <div className="lista-checks" id={id}>
      {opcoes.map((d) => (
        <div className="form-check" key={d.id}>
          <input
            className="form-check-input"
            type="checkbox"
            id={`${id}-${d.id}`}
            checked={selecionadas.includes(d.id)}
            onChange={() => aoAlternar(d.id)}
          />
          <label className="form-check-label" htmlFor={`${id}-${d.id}`}>
            <strong>{d.codigo}</strong> · {d.nome}
          </label>
        </div>
      ))}
      {opcoes.length === 0 && <span className="small text-body-secondary">Nenhuma disciplina cadastrada.</span>}
    </div>
  )
}
