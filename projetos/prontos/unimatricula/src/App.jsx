import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import RotaProtegida from './components/RotaProtegida.jsx'
import { useTema } from './hooks/useTema.js'
import Login from './pages/Login.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'
import Comprovante from './pages/aluno/Comprovante.jsx'
import InicioAluno from './pages/aluno/InicioAluno.jsx'
import MinhasMatriculas from './pages/aluno/MinhasMatriculas.jsx'
import Ofertas from './pages/aluno/Ofertas.jsx'
import SolicitacoesAluno from './pages/aluno/SolicitacoesAluno.jsx'
import Alunos from './pages/secretaria/Alunos.jsx'
import Disciplinas from './pages/secretaria/Disciplinas.jsx'
import GradeOfertas from './pages/secretaria/GradeOfertas.jsx'
import PainelSecretaria from './pages/secretaria/PainelSecretaria.jsx'
import Professores from './pages/secretaria/Professores.jsx'
import SolicitacoesSecretaria from './pages/secretaria/SolicitacoesSecretaria.jsx'
import TurmaDetalhe from './pages/secretaria/TurmaDetalhe.jsx'
import TurmaEditor from './pages/secretaria/TurmaEditor.jsx'
import Turmas from './pages/secretaria/Turmas.jsx'

export default function App() {
  const { tema, alternarTema } = useTema()
  const layout = <Layout tema={tema} aoAlternarTema={alternarTema} />

  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* Área da instituição */}
      <Route path="/secretaria" element={<RotaProtegida perfil="secretaria">{layout}</RotaProtegida>}>
        <Route index element={<PainelSecretaria />} />
        <Route path="turmas" element={<Turmas />} />
        <Route path="turmas/nova" element={<TurmaEditor />} />
        <Route path="turmas/:id" element={<TurmaDetalhe />} />
        <Route path="turmas/:id/editar" element={<TurmaEditor />} />
        <Route path="grade" element={<GradeOfertas />} />
        <Route path="disciplinas" element={<Disciplinas />} />
        <Route path="professores" element={<Professores />} />
        <Route path="alunos" element={<Alunos />} />
        <Route path="solicitacoes" element={<SolicitacoesSecretaria />} />
      </Route>

      {/* Área do aluno */}
      <Route path="/aluno" element={<RotaProtegida perfil="aluno">{layout}</RotaProtegida>}>
        <Route index element={<InicioAluno />} />
        <Route path="matricula" element={<Ofertas />} />
        <Route path="matriculas" element={<MinhasMatriculas />} />
        <Route path="comprovante" element={<Comprovante />} />
        <Route path="solicitacoes" element={<SolicitacoesAluno />} />
      </Route>

      <Route path="*" element={<NaoEncontrada />} />
    </Routes>
  )
}
