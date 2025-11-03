import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Funcionario } from '../Funcionario';
import { NivelPermissao } from '../enums';

const FuncionarioForm: React.FC = () => {
  const { usuario } = useParams<{ usuario: string }>();
  const [formData, setFormData] = useState({
    nome: '',
    usuario: '',
    senha: '',
    nivelPermissao: NivelPermissao.OPERADOR
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (usuario) {
      const funcionario = Funcionario.carregarTodos().find(f => f.usuario === usuario);
      if (funcionario) {
        setFormData({
          nome: funcionario.nome,
          usuario: funcionario.usuario,
          senha: '', // Don't show password
          nivelPermissao: funcionario.nivelPermissao
        });
      }
    }
  }, [usuario]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = usuario ? Funcionario.carregarTodos().find(f => f.usuario === usuario)?.id || Date.now().toString() : Date.now().toString();
    const funcionario = new Funcionario(id, formData.nome, '', '', formData.usuario, formData.senha || 'default', formData.nivelPermissao);
    funcionario.salvar();
    navigate('/funcionarios');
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
      <button className="btn-voltar" onClick={() => navigate('/funcionarios')}>Voltar</button>
      <h2>{usuario ? 'Editar Funcionário' : 'Novo Funcionário'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="nome"
          placeholder="Nome"
          value={formData.nome}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="usuario"
          placeholder="Usuário"
          value={formData.usuario}
          onChange={handleChange}
          required
          disabled={!!usuario}
        />
        <input
          type="password"
          name="senha"
          placeholder="Senha"
          value={formData.senha}
          onChange={handleChange}
          required={!usuario}
        />
        <select name="nivelPermissao" value={formData.nivelPermissao} onChange={handleChange}>
          <option value={NivelPermissao.OPERADOR}>Operador</option>
          <option value={NivelPermissao.ENGENHEIRO}>Engenheiro</option>
          <option value={NivelPermissao.ADMINISTRADOR}>Administrador</option>
        </select>
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
};

export default FuncionarioForm;
