export class Peca {
    constructor(nome, tipo, fornecedor, status) {
        this.nome = nome;
        this.tipo = tipo;
        this.fornecedor = fornecedor;
        this.status = status;
    }
    atualizarStatus(novoStatus) {
        this.status = novoStatus;
        this.salvar();
    }
    salvar() {
        const key = 'pecas';
        let pecas = JSON.parse(localStorage.getItem(key) || '[]');
        const index = pecas.findIndex(p => p.nome === this.nome && p.fornecedor === this.fornecedor);
        if (index >= 0) {
            pecas[index] = this;
        }
        else {
            pecas.push(this);
        }
        localStorage.setItem(key, JSON.stringify(pecas, null, 2));
    }
    static carregar(nome, fornecedor) {
        const key = 'pecas';
        const pecas = JSON.parse(localStorage.getItem(key) || '[]');
        const data = pecas.find(p => p.nome === nome && p.fornecedor === fornecedor);
        if (data) {
            return new Peca(data.nome, data.tipo, data.fornecedor, data.status);
        }
        return null;
    }
    static carregarTodas() {
        const key = 'pecas';
        const pecas = JSON.parse(localStorage.getItem(key) || '[]');
        return pecas.map(p => new Peca(p.nome, p.tipo, p.fornecedor, p.status));
    }
}
