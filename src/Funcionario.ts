import { NivelPermissao } from './enums';

export class Funcionario {
  constructor(
    public id: string,
    public nome: string,
    public telefone: string,
    public endereco: string,
    public usuario: string,
    public senha: string,
    public nivelPermissao: NivelPermissao
  ) {}

  autenticar(usuario: string, senha: string): boolean {
    return this.usuario === usuario && this.senha === senha;
  }

  salvar(): void {
    const key = 'funcionarios';
    let funcionarios: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    const index = funcionarios.findIndex(f => f.id === this.id);
    if (index >= 0) {
      funcionarios[index] = this;
    } else {
      funcionarios.push(this);
    }
    localStorage.setItem(key, JSON.stringify(funcionarios, null, 2));
  }

  static carregar(id: string): Funcionario | null {
    const key = 'funcionarios';
    const funcionarios: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    const data = funcionarios.find(f => f.id === id);
    if (data) {
      return new Funcionario(data.id, data.nome, data.telefone, data.endereco, data.usuario, data.senha, data.nivelPermissao);
    }
    return null;
  }

  static carregarTodos(): Funcionario[] {
    const key = 'funcionarios';
    const funcionarios: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    return funcionarios.map(f => new Funcionario(f.id, f.nome, f.telefone, f.endereco, f.usuario, f.senha, f.nivelPermissao));
  }
}
