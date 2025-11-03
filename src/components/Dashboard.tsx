import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Dashboard - Sistema de Gestão da Produção de Aeronaves</h1>
      <nav>
        <h2>Cadastros</h2>
        <ul>
          <li><Link to="/aeronaves">Aeronaves</Link></li>
          <li><Link to="/pecas">Peças</Link></li>
          <li><Link to="/etapas">Etapas</Link></li>
          <li><Link to="/funcionarios">Funcionários</Link></li>
          <li><Link to="/testes">Testes</Link></li>
        </ul>
        <h2>Associações</h2>
        <ul>
          <li><Link to="/associar-peca-aeronave">Associar Peça à Aeronave</Link></li>
          <li><Link to="/associar-etapa-aeronave">Associar Etapa à Aeronave</Link></li>
          <li><Link to="/associar-funcionario-etapa">Associar Funcionário à Etapa</Link></li>
          <li><Link to="/associar-teste-aeronave">Associar Teste à Aeronave</Link></li>
        </ul>
        <h2>Gerenciamento</h2>
        <ul>
          <li><Link to="/atualizar-status-peca">Atualizar Status da Peça</Link></li>
          <li><Link to="/gerenciar-etapa">Iniciar/Finalizar Etapa</Link></li>
          <li><Link to="/relatorio">Gerar Relatório</Link></li>
        </ul>
      </nav>
      <button className="btn-voltar" onClick={() => navigate('/')}>Logout</button>
    </div>
  );
};

export default Dashboard;
