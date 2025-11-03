import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Aeronave } from '../Aeronave';
import { Teste } from '../Teste';
import { TipoTeste, ResultadoTeste } from '../enums';

const AssociarTesteAeronave: React.FC = () => {
  const [aeronaves, setAeronaves] = useState<Aeronave[]>([]);
  const [codigoAeronave, setCodigoAeronave] = useState('');
  const [tipo, setTipo] = useState<TipoTeste>(TipoTeste.ELETRICO);
  const [resultado, setResultado] = useState<ResultadoTeste>(ResultadoTeste.APROVADO);
  const navigate = useNavigate();

  useEffect(() => {
    setAeronaves(Aeronave.carregarTodas());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const aeronave = Aeronave.carregar(codigoAeronave);
    if (aeronave) {
      const teste = new Teste(tipo, resultado);
      aeronave.adicionarTeste(teste);
      aeronave.salvar();
      alert('Teste associado à aeronave com sucesso!');
      navigate('/dashboard');
    } else {
      alert('Aeronave não encontrada.');
    }
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Associar Teste à Aeronave</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Aeronave:</label>
          <select value={codigoAeronave} onChange={(e) => setCodigoAeronave(e.target.value)} required>
            <option value="">Selecione uma aeronave</option>
            {aeronaves.map(aeronave => (
              <option key={aeronave.codigo} value={aeronave.codigo}>
                {aeronave.modelo} ({aeronave.codigo})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Tipo do Teste:</label>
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
        <button type="submit">Associar</button>
        <button type="button" onClick={() => navigate('/dashboard')}>Cancelar</button>
      </form>
    </div>
  );
};

export default AssociarTesteAeronave;
