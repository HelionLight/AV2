import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Aeronave } from '../Aeronave';

const AeronaveList: React.FC = () => {
  const [aeronaves, setAeronaves] = useState<Aeronave[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setAeronaves(Aeronave.carregarTodas());
  }, []);

  const handleDelete = (codigo: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta aeronave?')) {
      const updated = aeronaves.filter(a => a.codigo !== codigo);
      localStorage.setItem('aeronaves', JSON.stringify(updated, null, 2));
      setAeronaves(updated);
    }
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Aeronaves</h2>
      <Link to="/aeronaves/novo">Nova Aeronave</Link>
      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Modelo</th>
            <th>Tipo</th>
            <th>Capacidade</th>
            <th>Alcance</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {aeronaves.map(aeronave => (
            <tr key={aeronave.codigo}>
              <td>{aeronave.codigo}</td>
              <td>{aeronave.modelo}</td>
              <td>{aeronave.tipo}</td>
              <td>{aeronave.capacidade}</td>
              <td>{aeronave.alcance}</td>
              <td>
                <button onClick={() => navigate(`/aeronaves/editar/${aeronave.codigo}`)}>Editar</button>
                <button onClick={() => handleDelete(aeronave.codigo)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AeronaveList;
