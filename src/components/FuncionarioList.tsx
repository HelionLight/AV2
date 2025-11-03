import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Funcionario } from '../Funcionario';

const FuncionarioList: React.FC = () => {
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setFuncionarios(Funcionario.carregarTodos());
  }, []);

  const handleDelete = (usuario: string) => {
    if (window.confirm('Tem certeza que deseja excluir este funcionário?')) {
      const updated = funcionarios.filter(f => f.usuario !== usuario);
      localStorage.setItem('funcionarios', JSON.stringify(updated, null, 2));
      setFuncionarios(updated);
    }
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Funcionários</h2>
      <Link to="/funcionarios/novo">Novo Funcionário</Link>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Usuário</th>
            <th>Nível de Permissão</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {funcionarios.map(funcionario => (
            <tr key={funcionario.usuario}>
              <td>{funcionario.nome}</td>
              <td>{funcionario.usuario}</td>
              <td>{funcionario.nivelPermissao}</td>
              <td>
                <button onClick={() => navigate(`/funcionarios/editar/${funcionario.usuario}`)}>Editar</button>
                <button onClick={() => handleDelete(funcionario.usuario)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FuncionarioList;
