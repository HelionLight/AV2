import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Peca } from '../Peca';

const PecaList: React.FC = () => {
  const [pecas, setPecas] = useState<Peca[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setPecas(Peca.carregarTodas());
  }, []);

  const handleDelete = (nome: string, fornecedor: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta peça?')) {
      const updated = pecas.filter(p => !(p.nome === nome && p.fornecedor === fornecedor));
      localStorage.setItem('pecas', JSON.stringify(updated, null, 2));
      setPecas(updated);
    }
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Peças</h2>
      <Link to="/pecas/novo">Nova Peça</Link>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Tipo</th>
            <th>Fornecedor</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {pecas.map(peca => (
            <tr key={`${peca.nome}-${peca.fornecedor}`}>
              <td>{peca.nome}</td>
              <td>{peca.tipo}</td>
              <td>{peca.fornecedor}</td>
              <td>{peca.status}</td>
              <td>
                <button onClick={() => navigate(`/pecas/editar/${peca.nome}/${peca.fornecedor}`)}>Editar</button>
                <button onClick={() => handleDelete(peca.nome, peca.fornecedor)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PecaList;
