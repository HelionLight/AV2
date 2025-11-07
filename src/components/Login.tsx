import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Funcionario } from '../Funcionario';

const Login: React.FC = () => {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Load funcionarios data if not present
    if (!localStorage.getItem('funcionarios')) {
      fetch('/data/funcionarios.json')
        .then(response => response.json())
        .then(data => {
          localStorage.setItem('funcionarios', JSON.stringify(data, null, 2));
        })
        .catch(error => {
          console.error('Error loading funcionarios:', error);
          // Fallback to hardcoded data
          const initialFuncionarios = [
            {
              id: '1',
              nome: 'Admin',
              telefone: '123456789',
              endereco: 'Rua Admin',
              usuario: 'admin',
              senha: 'admin',
              nivelPermissao: 'ADMINISTRADOR'
            }
          ];
          localStorage.setItem('funcionarios', JSON.stringify(initialFuncionarios, null, 2));
        });
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const funcionarios = Funcionario.carregarTodos();
    const user = funcionarios.find(f => f.usuario === usuario && f.senha === senha);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      navigate('/dashboard');
    } else {
      alert('Usuário ou senha inválidos');
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <p>Usuário padrão: admin, Senha: admin</p>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Usuário"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
};

export default Login;
