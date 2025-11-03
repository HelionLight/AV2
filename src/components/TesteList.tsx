import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Teste } from '../Teste';

const TesteList: React.FC = () => {
  const [testes, setTestes] = useState<Teste[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setTestes(Teste.carregarTodos());
  }, []);

  const handleDelete = (index: number) => {
    if (window.confirm('Tem certeza que deseja excluir este teste?')) {
      const updated = testes.filter((_, i) => i !== index);
      localStorage.setItem('testes', JSON.stringify(updated, null, 2));
      setTestes(updated);
    }
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Testes</h2>
      <Link to="/testes/novo">Novo Teste</Link>
      <table>
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Resultado</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {testes.map((teste, index) => (
            <tr key={index}>
              <td>{teste.tipo}</td>
              <td>{teste.resultado}</td>
              <td>
                <button onClick={() => navigate(`/testes/editar/${index}`)}>Editar</button>
                <button onClick={() => handleDelete(index)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TesteList;
