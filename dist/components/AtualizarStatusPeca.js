import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Peca } from '../Peca';
import { StatusPeca } from '../enums';
const AtualizarStatusPeca = () => {
    const [pecas, setPecas] = useState([]);
    const [nomePeca, setNomePeca] = useState('');
    const [fornecedor, setFornecedor] = useState('');
    const [status, setStatus] = useState(StatusPeca.EM_PRODUCAO);
    const navigate = useNavigate();
    useEffect(() => {
        setPecas(Peca.carregarTodos());
    }, []);
    const handleSubmit = (e) => {
        e.preventDefault();
        const peca = Peca.carregar(nomePeca, fornecedor);
        if (peca) {
            peca.status = status;
            peca.salvar();
            alert('Status da peça atualizado com sucesso!');
            navigate('/dashboard');
        }
        else {
            alert('Peça não encontrada.');
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Atualizar Status da Pe\u00E7a" }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsxs("div", { children: [_jsx("label", { children: "Pe\u00E7a:" }), _jsxs("select", { value: `${nomePeca}|${fornecedor}`, onChange: (e) => {
                                    const [nome, forn] = e.target.value.split('|');
                                    setNomePeca(nome);
                                    setFornecedor(forn);
                                }, required: true, children: [_jsx("option", { value: "", children: "Selecione uma pe\u00E7a" }), pecas.map(peca => (_jsxs("option", { value: `${peca.nome}|${peca.fornecedor}`, children: [peca.nome, " - ", peca.fornecedor, " (Status: ", peca.status, ")"] }, `${peca.nome}-${peca.fornecedor}`)))] })] }), _jsxs("div", { children: [_jsx("label", { children: "Novo Status:" }), _jsxs("select", { value: status, onChange: (e) => setStatus(e.target.value), children: [_jsx("option", { value: StatusPeca.EM_PRODUCAO, children: "Em Produ\u00E7\u00E3o" }), _jsx("option", { value: StatusPeca.EM_TRANSPORTE, children: "Em Transporte" }), _jsx("option", { value: StatusPeca.PRONTA, children: "Pronta" })] })] }), _jsx("button", { type: "submit", children: "Atualizar" }), _jsx("button", { type: "button", onClick: () => navigate('/dashboard'), children: "Cancelar" })] })] }));
};
export default AtualizarStatusPeca;
