export class Teste {
    constructor(tipo, resultado) {
        this.tipo = tipo;
        this.resultado = resultado;
    }
    salvar() {
        const key = 'testes';
        let testes = JSON.parse(localStorage.getItem(key) || '[]');
        testes.push(this);
        localStorage.setItem(key, JSON.stringify(testes, null, 2));
    }
    static carregarTodos() {
        const key = 'testes';
        const testes = JSON.parse(localStorage.getItem(key) || '[]');
        return testes.map(t => new Teste(t.tipo, t.resultado));
    }
}
