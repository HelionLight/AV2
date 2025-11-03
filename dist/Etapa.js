import { StatusEtapa } from './enums';
import { Funcionario } from './Funcionario';
export class Etapa {
    constructor(nome, prazo, // Assuming string for simplicity, could be Date
    status) {
        this.nome = nome;
        this.prazo = prazo;
        this.status = status;
        this.funcionarios = [];
    }
    iniciar(aeronave) {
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
    finalizar(aeronave) {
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
    associarFuncionario(funcionario) {
        if (!this.funcionarios.find(f => f.id === funcionario.id)) {
            this.funcionarios.push(funcionario);
            this.salvar();
        }
    }
    listarFuncionarios() {
        return this.funcionarios;
    }
    salvar() {
        const key = 'etapas';
        let etapas = JSON.parse(localStorage.getItem(key) || '[]');
        const index = etapas.findIndex(e => e.nome === this.nome);
        if (index >= 0) {
            etapas[index] = { ...this, funcionarios: this.funcionarios.map(f => f.id) };
        }
        else {
            etapas.push({ ...this, funcionarios: this.funcionarios.map(f => f.id) });
        }
        localStorage.setItem(key, JSON.stringify(etapas, null, 2));
    }
    static carregar(nome) {
        const key = 'etapas';
        const etapas = JSON.parse(localStorage.getItem(key) || '[]');
        const data = etapas.find(e => e.nome === nome);
        if (data) {
            const etapa = new Etapa(data.nome, data.prazo, data.status);
            etapa.funcionarios = data.funcionarios.map((id) => Funcionario.carregar(id)).filter((f) => f !== null);
            return etapa;
        }
        return null;
    }
    static carregarTodas() {
        const key = 'etapas';
        const etapas = JSON.parse(localStorage.getItem(key) || '[]');
        return etapas.map((data) => {
            const etapa = new Etapa(data.nome, data.prazo, data.status);
            etapa.funcionarios = data.funcionarios.map((id) => Funcionario.carregar(id)).filter((f) => f !== null);
            return etapa;
        });
    }
}
