import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AeronaveList from './components/AeronaveList';
import AeronaveForm from './components/AeronaveForm';
import PecaList from './components/PecaList';
import PecaForm from './components/PecaForm';
import EtapaList from './components/EtapaList';
import EtapaForm from './components/EtapaForm';
import FuncionarioList from './components/FuncionarioList';
import FuncionarioForm from './components/FuncionarioForm';
import TesteList from './components/TesteList';
import TesteForm from './components/TesteForm';
import Relatorio from './components/Relatorio';
import AssociarPecaAeronave from './components/AssociarPecaAeronave';
import AssociarEtapaAeronave from './components/AssociarEtapaAeronave';
import AssociarFuncionarioEtapa from './components/AssociarFuncionarioEtapa';
import AssociarTesteAeronave from './components/AssociarTesteAeronave';
import AtualizarStatusPeca from './components/AtualizarStatusPeca';
import GerenciarEtapa from './components/GerenciarEtapa';

const App: React.FC = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/aeronaves" element={<AeronaveList />} />
          <Route path="/aeronaves/novo" element={<AeronaveForm />} />
          <Route path="/aeronaves/editar/:codigo" element={<AeronaveForm />} />
          <Route path="/pecas" element={<PecaList />} />
          <Route path="/pecas/novo" element={<PecaForm />} />
          <Route path="/pecas/editar/:nome/:fornecedor" element={<PecaForm />} />
          <Route path="/etapas" element={<EtapaList />} />
          <Route path="/etapas/novo" element={<EtapaForm />} />
          <Route path="/etapas/editar/:nome" element={<EtapaForm />} />
          <Route path="/funcionarios" element={<FuncionarioList />} />
          <Route path="/funcionarios/novo" element={<FuncionarioForm />} />
          <Route path="/funcionarios/editar/:usuario" element={<FuncionarioForm />} />
          <Route path="/testes" element={<TesteList />} />
          <Route path="/testes/novo" element={<TesteForm />} />
          <Route path="/testes/editar/:index" element={<TesteForm />} />
          <Route path="/associar-peca-aeronave" element={<AssociarPecaAeronave />} />
          <Route path="/associar-etapa-aeronave" element={<AssociarEtapaAeronave />} />
          <Route path="/associar-funcionario-etapa" element={<AssociarFuncionarioEtapa />} />
          <Route path="/associar-teste-aeronave" element={<AssociarTesteAeronave />} />
          <Route path="/atualizar-status-peca" element={<AtualizarStatusPeca />} />
          <Route path="/gerenciar-etapa" element={<GerenciarEtapa />} />
          <Route path="/relatorio" element={<Relatorio />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
