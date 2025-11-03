import { Peca } from './Peca';
import { Etapa } from './Etapa';
import { Teste } from './Teste';
import { Funcionario } from './Funcionario';
export class Aeronave {
    constructor(codigo, modelo, tipo, capacidade, alcance) {
        this.codigo = codigo;
        this.modelo = modelo;
        this.tipo = tipo;
        this.capacidade = capacidade;
        this.alcance = alcance;
        this.pecas = [];
        this.etapas = [];
        this.testes = [];
    }
    adicionarPeca(peca) {
        if (!this.pecas.find(p => p.nome === peca.nome && p.fornecedor === peca.fornecedor)) {
            this.pecas.push(peca);
        }
    }
    adicionarEtapa(etapa) {
        if (!this.etapas.find(e => e.nome === etapa.nome)) {
            this.etapas.push(etapa);
        }
    }
    adicionarTeste(teste) {
        this.testes.push(teste);
    }
    detalhes() {
        const pecasStr = this.pecas.map(p => `Nome: ${p.nome}, Tipo: ${p.tipo}, Fornecedor: ${p.fornecedor}, Status: ${p.status}`).join('\n');
        const etapasStr = this.etapas.map(e => `Nome: ${e.nome}, Prazo: ${e.prazo}, Status: ${e.status}`).join('\n');
        const testesStr = this.testes.map(t => `Tipo: ${t.tipo}, Resultado: ${t.resultado}`).join('\n');
        return `Código: ${this.codigo}\nModelo: ${this.modelo}\nTipo: ${this.tipo}\nCapacidade: ${this.capacidade}\nAlcance: ${this.alcance}\n\nPeças:\n${pecasStr}\n\nEtapas:\n${etapasStr}\n\nTestes:\n${testesStr}`;
    }
    salvar() {
        const key = 'aeronaves';
        let aeronaves = JSON.parse(localStorage.getItem(key) || '[]');
        const index = aeronaves.findIndex(a => a.codigo === this.codigo);
        if (index >= 0) {
            aeronaves[index] = this.toJSON();
        }
        else {
            aeronaves.push(this.toJSON());
        }
        localStorage.setItem(key, JSON.stringify(aeronaves, null, 2));
    }
    toJSON() {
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
    static carregar(codigo) {
        const key = 'aeronaves';
        const aeronaves = JSON.parse(localStorage.getItem(key) || '[]');
        const data = aeronaves.find(a => a.codigo === codigo);
        if (data) {
            const aeronave = new Aeronave(data.codigo, data.modelo, data.tipo, data.capacidade, data.alcance);
            aeronave.pecas = data.pecas.map((p) => new Peca(p.nome, p.tipo, p.fornecedor, p.status));
            aeronave.etapas = data.etapas.map((e) => {
                const etapa = new Etapa(e.nome, e.prazo, e.status);
                // Load funcionarios by id
                etapa.funcionarios = e.funcionarios.map((id) => Funcionario.carregar(id)).filter((f) => f !== null);
                return etapa;
            });
            aeronave.testes = data.testes.map((t) => new Teste(t.tipo, t.resultado));
            return aeronave;
        }
        return null;
    }
    static carregarTodas() {
        const key = 'aeronaves';
        const aeronaves = JSON.parse(localStorage.getItem(key) || '[]');
        return aeronaves.map((data) => {
            const aeronave = new Aeronave(data.codigo, data.modelo, data.tipo, data.capacidade, data.alcance);
            aeronave.pecas = data.pecas.map((p) => new Peca(p.nome, p.tipo, p.fornecedor, p.status));
            aeronave.etapas = data.etapas.map((e) => {
                const etapa = new Etapa(e.nome, e.prazo, e.status);
                etapa.funcionarios = e.funcionarios.map((id) => Funcionario.carregar(id)).filter((f) => f !== null);
                return etapa;
            });
            aeronave.testes = data.testes.map((t) => new Teste(t.tipo, t.resultado));
            return aeronave;
        });
    }
}
