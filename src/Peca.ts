import { TipoPeca, StatusPeca } from './enums';

export class Peca {
  constructor(
    public nome: string,
    public tipo: TipoPeca,
    public fornecedor: string,
    public status: StatusPeca
  ) {}

  atualizarStatus(novoStatus: StatusPeca): void {
    this.status = novoStatus;
    this.salvar();
  }

  salvar(): void {
    const key = 'pecas';
    let pecas: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    const index = pecas.findIndex(p => p.nome === this.nome && p.fornecedor === this.fornecedor);
    if (index >= 0) {
      pecas[index] = this;
    } else {
      pecas.push(this);
    }
    localStorage.setItem(key, JSON.stringify(pecas, null, 2));
  }

  static carregar(nome: string, fornecedor: string): Peca | null {
    const key = 'pecas';
    const pecas: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    const data = pecas.find(p => p.nome === nome && p.fornecedor === fornecedor);
    if (data) {
      return new Peca(data.nome, data.tipo, data.fornecedor, data.status);
    }
    return null;
  }

  static carregarTodas(): Peca[] {
    const key = 'pecas';
    const pecas: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    return pecas.map(p => new Peca(p.nome, p.tipo, p.fornecedor, p.status));
  }
}
