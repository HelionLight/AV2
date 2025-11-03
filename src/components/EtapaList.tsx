import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Etapa } from '../Etapa';

const EtapaList: React.FC = () => {
  const [etapas, setEtapas] = useState<Etapa[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setEtapas(Etapa.carregarTodas());
  }, []);

  const handleDelete = (nome: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta etapa?')) {
      const updated = etapas.filter(e => e.nome !== nome);
      localStorage.setItem('etapas', JSON.stringify(updated, null, 2));
      setEtapas(updated);
    }
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Etapas</h2>
      <Link to="/etapas/novo">Nova Etapa</Link>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Prazo</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {etapas.map((etapa) => (
            <tr key={etapa.nome}>
              <td>{etapa.nome}</td>
              <td>{etapa.prazo}</td>
              <td>{etapa.status}</td>
              <td>
                <button onClick={() => navigate(`/etapas/editar/${etapa.nome}`)}>Editar</button>
                <button onClick={() => handleDelete(etapa.nome)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EtapaList;
