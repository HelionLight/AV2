import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Peca } from '../Peca';
import { StatusPeca } from '../enums';

const AtualizarStatusPeca: React.FC = () => {
  const [pecas, setPecas] = useState<Peca[]>([]);
  const [nomePeca, setNomePeca] = useState('');
  const [fornecedor, setFornecedor] = useState('');
  const [status, setStatus] = useState<StatusPeca>(StatusPeca.EM_PRODUCAO);
  const navigate = useNavigate();

  useEffect(() => {
    setPecas(Peca.carregarTodas());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const peca = Peca.carregar(nomePeca, fornecedor);
    if (peca) {
      peca.status = status;
      peca.salvar();
      alert('Status da peça atualizado com sucesso!');
      navigate('/dashboard');
    } else {
      alert('Peça não encontrada.');
    }
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Atualizar Status da Peça</h2>
      <form onSubmit={handleSubmit}>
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
                {peca.nome} - {peca.fornecedor} (Status: {peca.status})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Novo Status:</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as StatusPeca)}>
            <option value={StatusPeca.EM_PRODUCAO}>Em Produção</option>
            <option value={StatusPeca.EM_TRANSPORTE}>Em Transporte</option>
            <option value={StatusPeca.PRONTA}>Pronta</option>
          </select>
        </div>
        <button type="submit">Atualizar</button>
        <button type="button" onClick={() => navigate('/dashboard')}>Cancelar</button>
      </form>
    </div>
  );
};

export default AtualizarStatusPeca;
