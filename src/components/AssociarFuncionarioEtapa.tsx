import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Funcionario } from '../Funcionario';
import { Etapa } from '../Etapa';

const AssociarFuncionarioEtapa: React.FC = () => {
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [etapas, setEtapas] = useState<Etapa[]>([]);
  const [usuarioFuncionario, setUsuarioFuncionario] = useState('');
  const [nomeEtapa, setNomeEtapa] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setFuncionarios(Funcionario.carregarTodos());
    setEtapas(Etapa.carregarTodas());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const funcionario = funcionarios.find(f => f.usuario === usuarioFuncionario);
    const etapa = Etapa.carregar(nomeEtapa);
    if (funcionario && etapa) {
      etapa.associarFuncionario(funcionario);
      etapa.salvar();
      alert('Funcionário associado à etapa com sucesso!');
      navigate('/dashboard');
    } else {
      alert('Funcionário ou etapa não encontrada.');
    }
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Associar Funcionário à Etapa</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Funcionário:</label>
          <select value={usuarioFuncionario} onChange={(e) => setUsuarioFuncionario(e.target.value)} required>
            <option value="">Selecione um funcionário</option>
            {funcionarios.map(funcionario => (
              <option key={funcionario.usuario} value={funcionario.usuario}>
                {funcionario.nome} ({funcionario.usuario})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Etapa:</label>
          <select value={nomeEtapa} onChange={(e) => setNomeEtapa(e.target.value)} required>
            <option value="">Selecione uma etapa</option>
            {etapas.map(etapa => (
              <option key={etapa.nome} value={etapa.nome}>
                {etapa.nome}
              </option>
            ))}
          </select>
        </div>
        <button type="submit">Associar</button>
        <button type="button" onClick={() => navigate('/dashboard')}>Cancelar</button>
      </form>
    </div>
  );
};

export default AssociarFuncionarioEtapa;
