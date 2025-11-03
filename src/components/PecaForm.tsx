import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Peca } from '../Peca';
import { TipoPeca, StatusPeca } from '../enums';

const PecaForm: React.FC = () => {
  const { nome, fornecedor } = useParams<{ nome: string; fornecedor: string }>();
  const [formData, setFormData] = useState({
    nome: '',
    tipo: TipoPeca.NACIONAL,
    fornecedor: '',
    status: StatusPeca.EM_PRODUCAO
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (nome && fornecedor) {
      const peca = Peca.carregar(nome, fornecedor);
      if (peca) {
        setFormData({
          nome: peca.nome,
          tipo: peca.tipo,
          fornecedor: peca.fornecedor,
          status: peca.status
        });
      }
    }
  }, [nome, fornecedor]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const peca = new Peca(formData.nome, formData.tipo, formData.fornecedor, formData.status);
    peca.salvar();
    navigate('/pecas');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/pecas')}>Voltar</button>
      <h2>{nome ? 'Editar Peça' : 'Nova Peça'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="nome"
          placeholder="Nome"
          value={formData.nome}
          onChange={handleChange}
          required
          disabled={!!nome}
        />
        <select name="tipo" value={formData.tipo} onChange={handleChange}>
          <option value={TipoPeca.NACIONAL}>Nacional</option>
          <option value={TipoPeca.IMPORTADA}>Importada</option>
        </select>
        <input
          type="text"
          name="fornecedor"
          placeholder="Fornecedor"
          value={formData.fornecedor}
          onChange={handleChange}
          required
          disabled={!!fornecedor}
        />
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value={StatusPeca.EM_PRODUCAO}>Em Produção</option>
          <option value={StatusPeca.EM_TRANSPORTE}>Em Transporte</option>
          <option value={StatusPeca.PRONTA}>Pronta</option>
        </select>
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
};

export default PecaForm;
