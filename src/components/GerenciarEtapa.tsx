import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Etapa } from '../Etapa';
import { StatusEtapa } from '../enums';

const GerenciarEtapa: React.FC = () => {
  const [etapas, setEtapas] = useState<Etapa[]>([]);
  const [nomeEtapa, setNomeEtapa] = useState('');
  const [acao, setAcao] = useState<'iniciar' | 'finalizar'>('iniciar');
  const navigate = useNavigate();

  useEffect(() => {
    setEtapas(Etapa.carregarTodas());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const etapa = Etapa.carregar(nomeEtapa);
    if (etapa) {
      if (acao === 'iniciar') {
        etapa.status = StatusEtapa.ANDAMENTO;
      } else if (acao === 'finalizar') {
        etapa.status = StatusEtapa.CONCLUIDA;
      }
      etapa.salvar();
      alert(`Etapa ${acao === 'iniciar' ? 'iniciada' : 'finalizada'} com sucesso!`);
      navigate('/dashboard');
    } else {
      alert('Etapa não encontrada.');
    }
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Gerenciar Etapa</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Etapa:</label>
          <select value={nomeEtapa} onChange={(e) => setNomeEtapa(e.target.value)} required>
            <option value="">Selecione uma etapa</option>
            {etapas.map(etapa => (
              <option key={etapa.nome} value={etapa.nome}>
                {etapa.nome} (Status: {etapa.status})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Ação:</label>
          <select value={acao} onChange={(e) => setAcao(e.target.value as 'iniciar' | 'finalizar')}>
            <option value="iniciar">Iniciar Etapa</option>
            <option value="finalizar">Finalizar Etapa</option>
          </select>
        </div>
        <button type="submit">Executar</button>
        <button type="button" onClick={() => navigate('/dashboard')}>Cancelar</button>
      </form>
    </div>
  );
};

export default GerenciarEtapa;
