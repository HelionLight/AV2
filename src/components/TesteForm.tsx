import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Teste } from '../Teste';
import { TipoTeste, ResultadoTeste } from '../enums';

const TesteForm: React.FC = () => {
  const [tipo, setTipo] = useState<TipoTeste>(TipoTeste.ELETRICO);
  const [resultado, setResultado] = useState<ResultadoTeste>(ResultadoTeste.APROVADO);
  const navigate = useNavigate();
  const { index } = useParams<{ index: string }>();
  const isEdit = !!index;

  useEffect(() => {
    if (isEdit && index) {
      const testes = Teste.carregarTodos();
      const teste = testes[parseInt(index)];
      if (teste) {
        setTipo(teste.tipo);
        setResultado(teste.resultado);
      }
    }
  }, [index, isEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const teste = new Teste(tipo, resultado);
    if (isEdit && index) {
      const testes = Teste.carregarTodos();
      testes[parseInt(index)] = teste;
      localStorage.setItem('testes', JSON.stringify(testes, null, 2));
    } else {
      teste.salvar();
    }
    navigate('/testes');
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/testes')}>Voltar</button>
      <h2>{isEdit ? 'Editar Teste' : 'Novo Teste'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Tipo:</label>
          <select value={tipo} onChange={(e) => setTipo(e.target.value as TipoTeste)}>
            <option value={TipoTeste.ELETRICO}>Elétrico</option>
            <option value={TipoTeste.HIDRAULICO}>Hidráulico</option>
            <option value={TipoTeste.AERODINAMICO}>Aerodinâmico</option>
          </select>
        </div>
        <div>
          <label>Resultado:</label>
          <select value={resultado} onChange={(e) => setResultado(e.target.value as ResultadoTeste)}>
            <option value={ResultadoTeste.APROVADO}>Aprovado</option>
            <option value={ResultadoTeste.REPROVADO}>Reprovado</option>
          </select>
        </div>
        <button type="submit">Salvar</button>
        <button type="button" onClick={() => navigate('/testes')}>Cancelar</button>
      </form>
    </div>
  );
};

export default TesteForm;
