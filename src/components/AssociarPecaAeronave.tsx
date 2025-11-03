import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Aeronave } from '../Aeronave';
import { Peca } from '../Peca';

const AssociarPecaAeronave: React.FC = () => {
  const [aeronaves, setAeronaves] = useState<Aeronave[]>([]);
  const [pecas, setPecas] = useState<Peca[]>([]);
  const [codigoAeronave, setCodigoAeronave] = useState('');
  const [nomePeca, setNomePeca] = useState('');
  const [fornecedor, setFornecedor] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setAeronaves(Aeronave.carregarTodas());
    setPecas(Peca.carregarTodas());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const aeronave = Aeronave.carregar(codigoAeronave);
    const peca = Peca.carregar(nomePeca, fornecedor);
    if (aeronave && peca) {
      aeronave.adicionarPeca(peca);
      aeronave.salvar();
      alert('Peça associada à aeronave com sucesso!');
      navigate('/dashboard');
    } else {
      alert('Aeronave ou peça não encontrada.');
    }
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Associar Peça à Aeronave</h2>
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
          <label>Peça:</label>
          <select value={`${nomePeca}|${fornecedor}`} onChange={(e) => {
            const [nome, forn] = e.target.value.split('|');
            setNomePeca(nome);
            setFornecedor(forn);
          }} required>
            <option value="">Selecione uma peça</option>
            {pecas.map(peca => (
              <option key={`${peca.nome}-${peca.fornecedor}`} value={`${peca.nome}|${peca.fornecedor}`}>
                {peca.nome} - {peca.fornecedor}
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

export default AssociarPecaAeronave;
