import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Relatorio } from '../Relatorio';
import { Aeronave } from '../Aeronave';

const RelatorioComponent: React.FC = () => {
  const navigate = useNavigate();
  const [nomeCliente, setNomeCliente] = useState('');
  const [dataEntrega, setDataEntrega] = useState('');
  const [codigoAeronave, setCodigoAeronave] = useState('');
  const [aeronaves, setAeronaves] = useState<Aeronave[]>([]);
  const [relatorios, setRelatorios] = useState<any[]>([]);

  useEffect(() => {
    setAeronaves(Aeronave.carregarTodas());
    const savedRelatorios = JSON.parse(localStorage.getItem('relatorios') || '[]');
    setRelatorios(savedRelatorios);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const aeronave = Aeronave.carregar(codigoAeronave);
    if (!aeronave) {
      alert('Aeronave não encontrada.');
      return;
    }
    Relatorio.salvarRelatorio(aeronave, nomeCliente, dataEntrega);
    alert('Relatório gerado e salvo.');
    // Refresh relatorios list
    const updatedRelatorios = JSON.parse(localStorage.getItem('relatorios') || '[]');
    setRelatorios(updatedRelatorios);
  };

  const downloadRelatorio = (relatorio: any) => {
    const blob = new Blob([relatorio.conteudo], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${relatorio.nome}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <button className="btn-voltar" onClick={() => navigate('/dashboard')}>Voltar</button>
      <h2>Gerar Relatório</h2>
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
          <label>Nome do Cliente:</label>
          <input
            type="text"
            value={nomeCliente}
            onChange={(e) => setNomeCliente(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Data de Entrega:</label>
          <input
            type="date"
            value={dataEntrega}
            onChange={(e) => setDataEntrega(e.target.value)}
            required
          />
        </div>
        <button type="submit">Gerar Relatório</button>
      </form>

      <h2>Relatórios Salvos</h2>
      <table>
        <thead>
          <tr>
            <th>Nome do Relatório</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {relatorios.map((relatorio, index) => (
            <tr key={index}>
              <td>{relatorio.nome}</td>
              <td>
                <button onClick={() => downloadRelatorio(relatorio)}>Download</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RelatorioComponent;
