import { Aeronave } from './Aeronave';

export class Relatorio {
  static gerarRelatorio(aeronave: Aeronave, nomeCliente: string, dataEntrega: string): string {
    const detalhes = aeronave.detalhes();
    const relatorio = `Relatório Final da Aeronave\n\nCliente: ${nomeCliente}\nData de Entrega: ${dataEntrega}\n\n${detalhes}`;
    return relatorio;
  }

  static salvarRelatorio(aeronave: Aeronave, nomeCliente: string, dataEntrega: string): void {
    const relatorio = this.gerarRelatorio(aeronave, nomeCliente, dataEntrega);
    const key = 'relatorios';
    let relatorios: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    relatorios.push({ nome: `relatorio_${aeronave.codigo}_${Date.now()}`, conteudo: relatorio });
    localStorage.setItem(key, JSON.stringify(relatorios, null, 2));
  }
}
