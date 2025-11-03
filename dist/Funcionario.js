export class Funcionario {
    constructor(id, nome, telefone, endereco, usuario, senha, nivelPermissao) {
        this.id = id;
        this.nome = nome;
        this.telefone = telefone;
        this.endereco = endereco;
        this.usuario = usuario;
        this.senha = senha;
        this.nivelPermissao = nivelPermissao;
    }
    autenticar(usuario, senha) {
        return this.usuario === usuario && this.senha === senha;
    }
    salvar() {
        const key = 'funcionarios';
        let funcionarios = JSON.parse(localStorage.getItem(key) || '[]');
        const index = funcionarios.findIndex(f => f.id === this.id);
        if (index >= 0) {
            funcionarios[index] = this;
        }
        else {
            funcionarios.push(this);
        }
        localStorage.setItem(key, JSON.stringify(funcionarios, null, 2));
    }
    static carregar(id) {
        const key = 'funcionarios';
        const funcionarios = JSON.parse(localStorage.getItem(key) || '[]');
        const data = funcionarios.find(f => f.id === id);
        if (data) {
            return new Funcionario(data.id, data.nome, data.telefone, data.endereco, data.usuario, data.senha, data.nivelPermissao);
        }
        return null;
    }
    static carregarTodos() {
        const key = 'funcionarios';
        const funcionarios = JSON.parse(localStorage.getItem(key) || '[]');
        return funcionarios.map(f => new Funcionario(f.id, f.nome, f.telefone, f.endereco, f.usuario, f.senha, f.nivelPermissao));
    }
}
