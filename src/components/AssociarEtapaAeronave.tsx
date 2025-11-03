import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Aeronave } from '../Aeronave';
import { Etapa } from '../Etapa';

const AssociarEtapaAeronave: React.FC = () => {
  const [aeronaves, setAeronaves] = useState<Aeronave[]>([]);
  const [etapas, setEtapas] = useState<Etapa[]>([]);
  const [codigoAeronave, setCodigoAeronave] = useState('');
  const [nomeEtapa, setNomeEtapa] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setAeronaves(Aeronave.carregarTodas());
    setEtapas(Etapa.carregarTodas());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const aeronave = Aeronave.carregar(codigoAeronave);
    const etapa = Etapa.carregar(nomeEtapa);
    if (aeronave && etapa) {
      aeronave.adicionarEtapa(etapa);
      aeronave.salvar();
      alert('Etapa associada à aeronave com sucesso!');
      navigate('/dashboard');
    } else {
      alert('Aeronave ou etapa não encontrada.');
    }
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Associar Etapa à Aeronave</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Aeronave:</label>
          <select value={codigoAeronave} onChange={(e) => setCodigoAeronave(e.target.value)} required>
            <option value="">Selecione uma aeronave</option>
            {aeronaves.map(aeronave => (
              <option key={aeronave.codigo} value={aeronave.codigo}>
                {aeronave.modelo} ({aeronave.codigo})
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

export default AssociarEtapaAeronave;
