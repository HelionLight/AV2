import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Etapa } from '../Etapa';
import { StatusEtapa } from '../enums';

const EtapaForm: React.FC = () => {
  const { nome } = useParams<{ nome: string }>();
  const [formData, setFormData] = useState({
    nome: '',
    prazo: '',
    status: StatusEtapa.PENDENTE
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (nome) {
      const etapa = Etapa.carregar(nome);
      if (etapa) {
        setFormData({
          nome: etapa.nome,
          prazo: etapa.prazo,
          status: etapa.status
        });
      }
    }
  }, [nome]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const etapa = new Etapa(formData.nome, formData.prazo, formData.status);
    etapa.salvar();
    navigate('/etapas');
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
      <button className="btn-voltar" onClick={() => navigate('/etapas')}>Voltar</button>
      <h2>{nome ? 'Editar Etapa' : 'Nova Etapa'}</h2>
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
        <input
          type="text"
          name="prazo"
          placeholder="Prazo"
          value={formData.prazo}
          onChange={handleChange}
          required
        />
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value={StatusEtapa.PENDENTE}>Pendente</option>
          <option value={StatusEtapa.ANDAMENTO}>Em Andamento</option>
          <option value={StatusEtapa.CONCLUIDA}>Concluída</option>
        </select>
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
};

export default EtapaForm;
