import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Aeronave } from '../Aeronave';
import { TipoAeronave } from '../enums';

const AeronaveForm: React.FC = () => {
  const { codigo } = useParams<{ codigo: string }>();
  const [formData, setFormData] = useState({
    codigo: '',
    modelo: '',
    tipo: TipoAeronave.COMERCIAL,
    capacidade: 0,
    alcance: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (codigo) {
      const aeronave = Aeronave.carregar(codigo);
      if (aeronave) {
        setFormData({
          codigo: aeronave.codigo,
          modelo: aeronave.modelo,
          tipo: aeronave.tipo,
          capacidade: aeronave.capacidade,
          alcance: aeronave.alcance
        });
      }
    }
  }, [codigo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const aeronave = new Aeronave(formData.codigo, formData.modelo, formData.tipo, formData.capacidade, formData.alcance);
    aeronave.salvar();
    navigate('/aeronaves');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'capacidade' || name === 'alcance' ? parseInt(value) : value
    }));
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/aeronaves')}>Voltar</button>
      <h2>{codigo ? 'Editar Aeronave' : 'Nova Aeronave'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="codigo"
          placeholder="Código"
          value={formData.codigo}
          onChange={handleChange}
          required
          disabled={!!codigo}
        />
        <input
          type="text"
          name="modelo"
          placeholder="Modelo"
          value={formData.modelo}
          onChange={handleChange}
          required
        />
        <select name="tipo" value={formData.tipo} onChange={handleChange}>
          <option value={TipoAeronave.COMERCIAL}>Comercial</option>
          <option value={TipoAeronave.MILITAR}>Militar</option>
        </select>
        <input
          type="number"
          name="capacidade"
          placeholder="Capacidade"
          value={formData.capacidade}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="alcance"
          placeholder="Alcance"
          value={formData.alcance}
          onChange={handleChange}
          required
        />
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
};

export default AeronaveForm;
