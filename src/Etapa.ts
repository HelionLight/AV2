import { StatusEtapa } from './enums';
import { Funcionario } from './Funcionario';

export class Etapa {
  public funcionarios: Funcionario[] = [];

  constructor(
    public nome: string,
    public prazo: string, // Assuming string for simplicity, could be Date
    public status: StatusEtapa
  ) {}

  iniciar(aeronave?: import('./Aeronave').Aeronave): void {
    if (this.status !== StatusEtapa.PENDENTE) {
      console.log('A etapa não está pendente e não pode ser iniciada.');
      return;
    }
    if (aeronave) {
      // Enforce order: all previous etapas must be CONCLUIDA
      const index = aeronave.etapas.findIndex(e => e.nome === this.nome);
      if (index === -1) {
        console.log('Etapa não está associada à aeronave.');
        return;
      }
      for (let i = 0; i < index; i++) {
        if (aeronave.etapas[i].status !== StatusEtapa.CONCLUIDA) {
          console.log(`A etapa anterior "${aeronave.etapas[i].nome}" não foi concluída.`);
          return;
        }
      }
    }
    this.status = StatusEtapa.ANDAMENTO;
    this.salvar();
  }

  finalizar(aeronave?: import('./Aeronave').Aeronave): void {
    if (this.status !== StatusEtapa.ANDAMENTO) {
      console.log('A etapa não está em andamento e não pode ser finalizada.');
      return;
    }
    if (aeronave) {
      const index = aeronave.etapas.findIndex(e => e.nome === this.nome);
      if (index === -1) {
        console.log('Etapa não está associada à aeronave.');
        return;
      }
    }
    this.status = StatusEtapa.CONCLUIDA;
    this.salvar();
  }

  associarFuncionario(funcionario: Funcionario): void {
    if (!this.funcionarios.find(f => f.id === funcionario.id)) {
      this.funcionarios.push(funcionario);
      this.salvar();
    }
  }

  listarFuncionarios(): Funcionario[] {
    return this.funcionarios;
  }

  salvar(): void {
    const key = 'etapas';
    let etapas: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    const index = etapas.findIndex(e => e.nome === this.nome);
    if (index >= 0) {
      etapas[index] = { ...this, funcionarios: this.funcionarios.map(f => f.id) };
    } else {
      etapas.push({ ...this, funcionarios: this.funcionarios.map(f => f.id) });
    }
    localStorage.setItem(key, JSON.stringify(etapas, null, 2));
  }

  static carregar(nome: string): Etapa | null {
    const key = 'etapas';
    const etapas: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    const data = etapas.find(e => e.nome === nome);
    if (data) {
      const etapa = new Etapa(data.nome, data.prazo, data.status);
      etapa.funcionarios = data.funcionarios.map((id: string) => Funcionario.carregar(id)).filter((f: Funcionario | null) => f !== null) as Funcionario[];
      return etapa;
    }
    return null;
  }

  static carregarTodas(): Etapa[] {
    const key = 'etapas';
    const etapas: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    return etapas.map((data: any) => {
      const etapa = new Etapa(data.nome, data.prazo, data.status);
      etapa.funcionarios = data.funcionarios.map((id: string) => Funcionario.carregar(id)).filter((f: Funcionario | null) => f !== null) as Funcionario[];
      return etapa;
    });
  }
}
