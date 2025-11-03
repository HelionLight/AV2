import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Aeronave } from '../Aeronave';
import { Peca } from '../Peca';
const AssociarPecaAeronave = () => {
    const [aeronaves, setAeronaves] = useState([]);
    const [pecas, setPecas] = useState([]);
    const [codigoAeronave, setCodigoAeronave] = useState('');
    const [nomePeca, setNomePeca] = useState('');
    const [fornecedor, setFornecedor] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        setAeronaves(Aeronave.carregarTodos());
        setPecas(Peca.carregarTodos());
    }, []);
    const handleSubmit = (e) => {
        e.preventDefault();
        const aeronave = Aeronave.carregar(codigoAeronave);
        const peca = Peca.carregar(nomePeca, fornecedor);
        if (aeronave && peca) {
            aeronave.adicionarPeca(peca);
            aeronave.salvar();
            alert('Peça associada à aeronave com sucesso!');
            navigate('/dashboard');
        }
        else {
            alert('Aeronave ou peça não encontrada.');
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Associar Pe\u00E7a \u00E0 Aeronave" }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsxs("div", { children: [_jsx("label", { children: "Aeronave:" }), _jsxs("select", { value: codigoAeronave, onChange: (e) => setCodigoAeronave(e.target.value), required: true, children: [_jsx("option", { value: "", children: "Selecione uma aeronave" }), aeronaves.map(aeronave => (_jsxs("option", { value: aeronave.codigo, children: [aeronave.modelo, " (", aeronave.codigo, ")"] }, aeronave.codigo)))] })] }), _jsxs("div", { children: [_jsx("label", { children: "Pe\u00E7a:" }), _jsxs("select", { value: `${nomePeca}|${fornecedor}`, onChange: (e) => {
                                    const [nome, forn] = e.target.value.split('|');
                                    setNomePeca(nome);
                                    setFornecedor(forn);
                                }, required: true, children: [_jsx("option", { value: "", children: "Selecione uma pe\u00E7a" }), pecas.map(peca => (_jsxs("option", { value: `${peca.nome}|${peca.fornecedor}`, children: [peca.nome, " - ", peca.fornecedor] }, `${peca.nome}-${peca.fornecedor}`)))] })] }), _jsx("button", { type: "submit", children: "Associar" }), _jsx("button", { type: "button", onClick: () => navigate('/dashboard'), children: "Cancelar" })] })] }));
};
export default AssociarPecaAeronave;
