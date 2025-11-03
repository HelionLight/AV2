import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Etapa } from '../Etapa';
import { StatusEtapa } from '../enums';
const GerenciarEtapa = () => {
    const [etapas, setEtapas] = useState([]);
    const [nomeEtapa, setNomeEtapa] = useState('');
    const [acao, setAcao] = useState('iniciar');
    const navigate = useNavigate();
    useEffect(() => {
        setEtapas(Etapa.carregarTodos());
    }, []);
    const handleSubmit = (e) => {
        e.preventDefault();
        const etapa = Etapa.carregar(nomeEtapa);
        if (etapa) {
            if (acao === 'iniciar') {
                etapa.status = StatusEtapa.ANDAMENTO;
            }
            else if (acao === 'finalizar') {
                etapa.status = StatusEtapa.CONCLUIDA;
            }
            etapa.salvar();
            alert(`Etapa ${acao === 'iniciar' ? 'iniciada' : 'finalizada'} com sucesso!`);
            navigate('/dashboard');
        }
        else {
            alert('Etapa não encontrada.');
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Gerenciar Etapa" }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsxs("div", { children: [_jsx("label", { children: "Etapa:" }), _jsxs("select", { value: nomeEtapa, onChange: (e) => setNomeEtapa(e.target.value), required: true, children: [_jsx("option", { value: "", children: "Selecione uma etapa" }), etapas.map(etapa => (_jsxs("option", { value: etapa.nome, children: [etapa.nome, " (Status: ", etapa.status, ")"] }, etapa.nome)))] })] }), _jsxs("div", { children: [_jsx("label", { children: "A\u00E7\u00E3o:" }), _jsxs("select", { value: acao, onChange: (e) => setAcao(e.target.value), children: [_jsx("option", { value: "iniciar", children: "Iniciar Etapa" }), _jsx("option", { value: "finalizar", children: "Finalizar Etapa" })] })] }), _jsx("button", { type: "submit", children: "Executar" }), _jsx("button", { type: "button", onClick: () => navigate('/dashboard'), children: "Cancelar" })] })] }));
};
export default GerenciarEtapa;
