import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Funcionario } from '../Funcionario';
import { Etapa } from '../Etapa';
const AssociarFuncionarioEtapa = () => {
    const [funcionarios, setFuncionarios] = useState([]);
    const [etapas, setEtapas] = useState([]);
    const [usuarioFuncionario, setUsuarioFuncionario] = useState('');
    const [nomeEtapa, setNomeEtapa] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        setFuncionarios(Funcionario.carregarTodos());
        setEtapas(Etapa.carregarTodos());
    }, []);
    const handleSubmit = (e) => {
        e.preventDefault();
        const funcionario = funcionarios.find(f => f.usuario === usuarioFuncionario);
        const etapa = Etapa.carregar(nomeEtapa);
        if (funcionario && etapa) {
            etapa.adicionarFuncionario(funcionario);
            etapa.salvar();
            alert('Funcionário associado à etapa com sucesso!');
            navigate('/dashboard');
        }
        else {
            alert('Funcionário ou etapa não encontrada.');
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Associar Funcion\u00E1rio \u00E0 Etapa" }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsxs("div", { children: [_jsx("label", { children: "Funcion\u00E1rio:" }), _jsxs("select", { value: usuarioFuncionario, onChange: (e) => setUsuarioFuncionario(e.target.value), required: true, children: [_jsx("option", { value: "", children: "Selecione um funcion\u00E1rio" }), funcionarios.map(funcionario => (_jsxs("option", { value: funcionario.usuario, children: [funcionario.nome, " (", funcionario.usuario, ")"] }, funcionario.usuario)))] })] }), _jsxs("div", { children: [_jsx("label", { children: "Etapa:" }), _jsxs("select", { value: nomeEtapa, onChange: (e) => setNomeEtapa(e.target.value), required: true, children: [_jsx("option", { value: "", children: "Selecione uma etapa" }), etapas.map(etapa => (_jsx("option", { value: etapa.nome, children: etapa.nome }, etapa.nome)))] })] }), _jsx("button", { type: "submit", children: "Associar" }), _jsx("button", { type: "button", onClick: () => navigate('/dashboard'), children: "Cancelar" })] })] }));
};
export default AssociarFuncionarioEtapa;
