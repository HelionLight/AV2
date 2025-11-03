import * as readline from 'readline';
import { Aeronave } from './Aeronave';
import { Peca } from './Peca';
import { Etapa } from './Etapa';
import { Funcionario } from './Funcionario';
import { Teste } from './Teste';
import { Relatorio } from './Relatorio';
import { TipoAeronave, TipoPeca, StatusPeca, StatusEtapa, NivelPermissao, TipoTeste, ResultadoTeste } from './enums';
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
let currentUser = null;
function question(query) {
    return new Promise(resolve => rl.question(query, resolve));
}
async function autenticar() {
    const usuario = await question('Usuário: ');
    const senha = await question('Senha: ');
    const funcionarios = Funcionario.carregarTodos();
    const user = funcionarios.find(f => f.autenticar(usuario, senha));
    if (user) {
        currentUser = user;
        console.log(`Bem-vindo, ${user.nome}!`);
    }
    else {
        console.log('Usuário ou senha inválidos.');
    }
}
async function verificarPermissao(niveisPermitidos) {
    if (!currentUser) {
        console.log('Por favor, autentique-se primeiro.');
        await autenticar();
        if (!currentUser) {
            rl.close();
            return false;
        }
    }
    if (!niveisPermitidos.includes(currentUser.nivelPermissao)) {
        console.log('Você não tem permissão para executar esta ação.');
        return false;
    }
    return true;
}
async function menu() {
    while (true) {
        console.log('\nMenu:');
        console.log('1. Cadastrar Aeronave');
        console.log('2. Cadastrar Peça');
        console.log('3. Cadastrar Etapa');
        console.log('4. Cadastrar Funcionário');
        console.log('5. Associar Funcionário a Etapa');
        console.log('6. Atualizar Status da Peça');
        console.log('7. Iniciar Etapa');
        console.log('8. Finalizar Etapa');
        console.log('9. Registrar Teste');
        console.log('10. Gerar Relatório');
        console.log('11. Associar Peça a Aeronave');
        console.log('12. Associar Etapa a Aeronave');
        console.log('13. Associar Teste a Aeronave');
        console.log('0. Sair');
        const opcao = await question('Escolha uma opção: ');
        switch (opcao) {
            case '1':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO])) {
                    await cadastrarAeronave();
                }
                break;
            case '2':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO])) {
                    await cadastrarPeca();
                }
                break;
            case '3':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO])) {
                    await cadastrarEtapa();
                }
                break;
            case '4':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR])) {
                    await cadastrarFuncionario();
                }
                break;
            case '5':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO])) {
                    await associarFuncionarioEtapa();
                }
                break;
            case '6':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO, NivelPermissao.OPERADOR])) {
                    await atualizarStatusPeca();
                }
                break;
            case '7':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO, NivelPermissao.OPERADOR])) {
                    await iniciarEtapa();
                }
                break;
            case '8':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO, NivelPermissao.OPERADOR])) {
                    await finalizarEtapa();
                }
                break;
            case '9':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO])) {
                    await registrarTeste();
                }
                break;
            case '10':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO, NivelPermissao.OPERADOR])) {
                    await gerarRelatorio();
                }
                break;
            case '11':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO])) {
                    await associarPecaAeronave();
                }
                break;
            case '12':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO])) {
                    await associarEtapaAeronave();
                }
                break;
            case '13':
                if (await verificarPermissao([NivelPermissao.ADMINISTRADOR, NivelPermissao.ENGENHEIRO])) {
                    await associarTesteAeronave();
                }
                break;
            case '0':
                rl.close();
                return;
            default:
                console.log('Opção inválida.');
        }
    }
}
async function cadastrarAeronave() {
    const codigo = await question('Código: ');
    if (Aeronave.carregar(codigo)) {
        console.log('Código já cadastrado.');
        return;
    }
    const modelo = await question('Modelo: ');
    const tipoStr = await question('Tipo (COMERCIAL/MILITAR): ');
    const tipo = TipoAeronave[tipoStr];
    if (!tipo) {
        console.log('Tipo inválido.');
        return;
    }
    const capacidadeStr = await question('Capacidade: ');
    const capacidade = parseInt(capacidadeStr);
    const alcanceStr = await question('Alcance: ');
    const alcance = parseInt(alcanceStr);
    const aeronave = new Aeronave(codigo, modelo, tipo, capacidade, alcance);
    aeronave.salvar();
    console.log('Aeronave cadastrada com sucesso.');
}
async function cadastrarPeca() {
    const nome = await question('Nome da peça: ');
    const tipoStr = await question('Tipo (NACIONAL/IMPORTADA): ');
    const tipo = TipoPeca[tipoStr];
    if (!tipo) {
        console.log('Tipo inválido.');
        return;
    }
    const fornecedor = await question('Fornecedor: ');
    const statusStr = await question('Status (EM_PRODUCAO/EM_TRANSPORTE/PRONTA): ');
    const status = StatusPeca[statusStr];
    if (!status) {
        console.log('Status inválido.');
        return;
    }
    const peca = new Peca(nome, tipo, fornecedor, status);
    peca.salvar();
    console.log('Peça cadastrada com sucesso.');
}
async function cadastrarEtapa() {
    const nome = await question('Nome da etapa: ');
    const prazo = await question('Prazo: ');
    const statusStr = await question('Status (PENDENTE/ANDAMENTO/CONCLUIDA): ');
    const status = StatusEtapa[statusStr];
    if (!status) {
        console.log('Status inválido.');
        return;
    }
    const etapa = new Etapa(nome, prazo, status);
    etapa.salvar();
    console.log('Etapa cadastrada com sucesso.');
}
async function cadastrarFuncionario() {
    const id = await question('ID: ');
    if (Funcionario.carregar(id)) {
        console.log('ID já cadastrado.');
        return;
    }
    const nome = await question('Nome: ');
    const telefone = await question('Telefone: ');
    const endereco = await question('Endereço: ');
    const usuario = await question('Usuário: ');
    const senha = await question('Senha: ');
    const nivelStr = await question('Nível (ADMINISTRADOR/ENGENHEIRO/OPERADOR): ');
    const nivel = NivelPermissao[nivelStr];
    if (!nivel) {
        console.log('Nível inválido.');
        return;
    }
    const funcionario = new Funcionario(id, nome, telefone, endereco, usuario, senha, nivel);
    funcionario.salvar();
    console.log('Funcionário cadastrado com sucesso.');
}
async function associarFuncionarioEtapa() {
    const idFuncionario = await question('ID do Funcionário: ');
    const funcionario = Funcionario.carregar(idFuncionario);
    if (!funcionario) {
        console.log('Funcionário não encontrado.');
        return;
    }
    const nomeEtapa = await question('Nome da Etapa: ');
    const etapa = Etapa.carregar(nomeEtapa);
    if (!etapa) {
        console.log('Etapa não encontrada.');
        return;
    }
    etapa.associarFuncionario(funcionario);
    console.log('Funcionário associado à etapa.');
}
async function atualizarStatusPeca() {
    const nome = await question('Nome da Peça: ');
    const fornecedor = await question('Fornecedor: ');
    const peca = Peca.carregar(nome, fornecedor);
    if (!peca) {
        console.log('Peça não encontrada.');
        return;
    }
    const statusStr = await question('Novo Status (EM_PRODUCAO/EM_TRANSPORTE/PRONTA): ');
    const status = StatusPeca[statusStr];
    if (!status) {
        console.log('Status inválido.');
        return;
    }
    peca.atualizarStatus(status);
    console.log('Status da peça atualizado.');
}
async function iniciarEtapa() {
    const codigoAeronave = await question('Código da Aeronave: ');
    const aeronave = Aeronave.carregar(codigoAeronave);
    if (!aeronave) {
        console.log('Aeronave não encontrada.');
        return;
    }
    const nomeEtapa = await question('Nome da Etapa: ');
    const etapa = aeronave.etapas.find(e => e.nome === nomeEtapa);
    if (!etapa) {
        console.log('Etapa não encontrada na aeronave.');
        return;
    }
    etapa.iniciar(aeronave);
    aeronave.salvar();
    console.log('Etapa iniciada.');
}
async function finalizarEtapa() {
    const codigoAeronave = await question('Código da Aeronave: ');
    const aeronave = Aeronave.carregar(codigoAeronave);
    if (!aeronave) {
        console.log('Aeronave não encontrada.');
        return;
    }
    const nomeEtapa = await question('Nome da Etapa: ');
    const etapa = aeronave.etapas.find(e => e.nome === nomeEtapa);
    if (!etapa) {
        console.log('Etapa não encontrada na aeronave.');
        return;
    }
    etapa.finalizar(aeronave);
    aeronave.salvar();
    console.log('Etapa finalizada.');
}
async function registrarTeste() {
    const codigoAeronave = await question('Código da Aeronave para associar o teste: ');
    const aeronave = Aeronave.carregar(codigoAeronave);
    if (!aeronave) {
        console.log('Aeronave não encontrada.');
        return;
    }
    const tipoStr = await question('Tipo do Teste (ELETRICO/HIDRAULICO/AERODINAMICO): ');
    const tipo = TipoTeste[tipoStr];
    if (!tipo) {
        console.log('Tipo inválido.');
        return;
    }
    const resultadoStr = await question('Resultado (APROVADO/REPROVADO): ');
    const resultado = ResultadoTeste[resultadoStr];
    if (!resultado) {
        console.log('Resultado inválido.');
        return;
    }
    const teste = new Teste(tipo, resultado);
    aeronave.adicionarTeste(teste);
    aeronave.salvar();
    console.log('Teste registrado e associado à aeronave.');
}
async function gerarRelatorio() {
    const codigo = await question('Código da Aeronave: ');
    const aeronave = Aeronave.carregar(codigo);
    if (!aeronave) {
        console.log('Aeronave não encontrada.');
        return;
    }
    const nomeCliente = await question('Nome do Cliente: ');
    const dataEntrega = await question('Data de Entrega: ');
    Relatorio.salvarRelatorio(aeronave, nomeCliente, dataEntrega);
    console.log('Relatório gerado e salvo.');
}
async function associarPecaAeronave() {
    const codigoAeronave = await question('Código da Aeronave: ');
    const aeronave = Aeronave.carregar(codigoAeronave);
    if (!aeronave) {
        console.log('Aeronave não encontrada.');
        return;
    }
    const nomePeca = await question('Nome da Peça: ');
    const fornecedor = await question('Fornecedor: ');
    const peca = Peca.carregar(nomePeca, fornecedor);
    if (!peca) {
        console.log('Peça não encontrada.');
        return;
    }
    aeronave.adicionarPeca(peca);
    aeronave.salvar();
    console.log('Peça associada à aeronave.');
}
async function associarEtapaAeronave() {
    const codigoAeronave = await question('Código da Aeronave: ');
    const aeronave = Aeronave.carregar(codigoAeronave);
    if (!aeronave) {
        console.log('Aeronave não encontrada.');
        return;
    }
    const nomeEtapa = await question('Nome da Etapa: ');
    const etapa = Etapa.carregar(nomeEtapa);
    if (!etapa) {
        console.log('Etapa não encontrada.');
        return;
    }
    aeronave.adicionarEtapa(etapa);
    aeronave.salvar();
    console.log('Etapa associada à aeronave.');
}
async function associarTesteAeronave() {
    const codigoAeronave = await question('Código da Aeronave: ');
    const aeronave = Aeronave.carregar(codigoAeronave);
    if (!aeronave) {
        console.log('Aeronave não encontrada.');
        return;
    }
    const tipoStr = await question('Tipo do Teste (ELETRICO/HIDRAULICO/AERODINAMICO): ');
    const tipo = TipoTeste[tipoStr];
    if (!tipo) {
        console.log('Tipo inválido.');
        return;
    }
    const resultadoStr = await question('Resultado (APROVADO/REPROVADO): ');
    const resultado = ResultadoTeste[resultadoStr];
    if (!resultado) {
        console.log('Resultado inválido.');
        return;
    }
    const teste = new Teste(tipo, resultado);
    aeronave.adicionarTeste(teste);
    aeronave.salvar();
    console.log('Teste associado à aeronave.');
}
menu().catch(console.error);
