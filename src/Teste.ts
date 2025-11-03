import { TipoTeste, ResultadoTeste } from './enums';

export class Teste {
  constructor(
    public tipo: TipoTeste,
    public resultado: ResultadoTeste
  ) {}

  salvar(): void {
    const key = 'testes';
    let testes: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    testes.push(this);
    localStorage.setItem(key, JSON.stringify(testes, null, 2));
  }

  static carregarTodos(): Teste[] {
    const key = 'testes';
    const testes: any[] = JSON.parse(localStorage.getItem(key) || '[]');
    return testes.map(t => new Teste(t.tipo, t.resultado));
  }
}
