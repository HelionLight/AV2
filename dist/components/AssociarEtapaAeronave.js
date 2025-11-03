import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Aeronave } from '../Aeronave';
import { Etapa } from '../Etapa';
const AssociarEtapaAeronave = () => {
    const [aeronaves, setAeronaves] = useState([]);
    const [etapas, setEtapas] = useState([]);
    const [codigoAeronave, setCodigoAeronave] = useState('');
    const [nomeEtapa, setNomeEtapa] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        setAeronaves(Aeronave.carregarTodos());
        setEtapas(Etapa.carregarTodos());
    }, []);
    const handleSubmit = (e) => {
        e.preventDefault();
        const aeronave = Aeronave.carregar(codigoAeronave);
        const etapa = Etapa.carregar(nomeEtapa);
        if (aeronave && etapa) {
            aeronave.adicionarEtapa(etapa);
            aeronave.salvar();
            alert('Etapa associada à aeronave com sucesso!');
            navigate('/dashboard');
        }
        else {
            alert('Aeronave ou etapa não encontrada.');
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Associar Etapa \u00E0 Aeronave" }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsxs("div", { children: [_jsx("label", { children: "Aeronave:" }), _jsxs("select", { value: codigoAeronave, onChange: (e) => setCodigoAeronave(e.target.value), required: true, children: [_jsx("option", { value: "", children: "Selecione uma aeronave" }), aeronaves.map(aeronave => (_jsxs("option", { value: aeronave.codigo, children: [aeronave.modelo, " (", aeronave.codigo, ")"] }, aeronave.codigo)))] })] }), _jsxs("div", { children: [_jsx("label", { children: "Etapa:" }), _jsxs("select", { value: nomeEtapa, onChange: (e) => setNomeEtapa(e.target.value), required: true, children: [_jsx("option", { value: "", children: "Selecione uma etapa" }), etapas.map(etapa => (_jsx("option", { value: etapa.nome, children: etapa.nome }, etapa.nome)))] })] }), _jsx("button", { type: "submit", children: "Associar" }), _jsx("button", { type: "button", onClick: () => navigate('/dashboard'), children: "Cancelar" })] })] }));
};
export default AssociarEtapaAeronave;
