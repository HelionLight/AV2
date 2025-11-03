import { TipoAeronave } from './enums';
import { Peca } from './Peca';
import { Etapa } from './Etapa';
import { Teste } from './Teste';
import { Funcionario } from './Funcionario';

export class Aeronave {
  public pecas: Peca[] = [];
  public etapas: Etapa[] = [];
  public testes: Teste[] = [];

  constructor(
    public codigo: string,
    public modelo: string,
    public tipo: TipoAeronave,
    public capacidade: number,
    public alcance: number
  ) {}

  adicionarPeca(peca: Peca): void {
    if (!this.pecas.find(p => p.nome === peca.nome && p.fornecedor === peca.fornecedor)) {
      this.pecas.push(peca);
    }
  }

  adicionarEtapa(etapa: Etapa): void {
    if (!this.etapas.find(e => e.nome === etapa.nome)) {
      this.etapas.push(etapa);
    }
  }

  adicionarTeste(teste: Teste): void {
    this.testes.push(teste);
  }

  detalhes(): string {
    const pecasStr = this.pecas.map(p => `Nome: ${p.nome}, Tipo: ${p.tipo}, Fornecedor: ${p.fornecedor}, Status: ${p.status}`).join('\n');
    const etapasStr = this.etapas.map(e => `Nome: ${e.nome}, Prazo: ${e.prazo}, Status: ${e.status}`).join('\n');
    const testesStr = this.testes.map(t => `Tipo: ${t.tipo}, Resultado: ${t.resultado}`).join('\n');
    return `Código: ${this.codigo}\nModelo: ${this.modelo}\nTipo: ${this.tipo}\nCapacidade: ${this.capacidade}\nAlcance: ${this.alcance}\n\nPeças:\n${pecasStr}\n\nEtapas:\n${etapasStr}\n\nTestes:\n${testesStr}`;
  }

  salvar(): void {
    const key = 'aeronaves';
    let aeronaves: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    const index = aeronaves.findIndex(a => a.codigo === this.codigo);
    if (index >= 0) {
      aeronaves[index] = this.toJSON();
    } else {
      aeronaves.push(this.toJSON());
    }
    localStorage.setItem(key, JSON.stringify(aeronaves, null, 2));
  }

  toJSON(): any {
    return {
      codigo: this.codigo,
      modelo: this.modelo,
      tipo: this.tipo,
      capacidade: this.capacidade,
      alcance: this.alcance,
      pecas: this.pecas.map(p => ({ nome: p.nome, tipo: p.tipo, fornecedor: p.fornecedor, status: p.status })),
      etapas: this.etapas.map(e => ({ nome: e.nome, prazo: e.prazo, status: e.status, funcionarios: e.listarFuncionarios().map(f => f.id) })),
      testes: this.testes.map(t => ({ tipo: t.tipo, resultado: t.resultado }))
    };
  }

  static carregar(codigo: string): Aeronave | null {
    const key = 'aeronaves';
    const aeronaves: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    const data = aeronaves.find(a => a.codigo === codigo);
    if (data) {
      const aeronave = new Aeronave(data.codigo, data.modelo, data.tipo, data.capacidade, data.alcance);
      aeronave.pecas = data.pecas.map((p: any) => new Peca(p.nome, p.tipo, p.fornecedor, p.status));
      aeronave.etapas = data.etapas.map((e: any) => {
        const etapa = new Etapa(e.nome, e.prazo, e.status);
        // Load funcionarios by id
        etapa.funcionarios = e.funcionarios.map((id: string) => Funcionario.carregar(id)).filter((f: any) => f !== null);
        return etapa;
      });
      aeronave.testes = data.testes.map((t: any) => new Teste(t.tipo, t.resultado));
      return aeronave;
    }
    return null;
  }

  static carregarTodas(): Aeronave[] {
    const key = 'aeronaves';
    const aeronaves: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    return aeronaves.map((data: any) => {
      const aeronave = new Aeronave(data.codigo, data.modelo, data.tipo, data.capacidade, data.alcance);
      aeronave.pecas = data.pecas.map((p: any) => new Peca(p.nome, p.tipo, p.fornecedor, p.status));
      aeronave.etapas = data.etapas.map((e: any) => {
        const etapa = new Etapa(e.nome, e.prazo, e.status);
        etapa.funcionarios = e.funcionarios.map((id: string) => Funcionario.carregar(id)).filter((f: any) => f !== null);
        return etapa;
      });
      aeronave.testes = data.testes.map((t: any) => new Teste(t.tipo, t.resultado));
      return aeronave;
    });
  }
}
