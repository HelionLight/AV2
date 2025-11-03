import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Relatorio } from '../Relatorio';
import { Aeronave } from '../Aeronave';
const RelatorioComponent = () => {
    const [nomeCliente, setNomeCliente] = useState('');
    const [dataEntrega, setDataEntrega] = useState('');
    const [codigoAeronave, setCodigoAeronave] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        const aeronave = Aeronave.carregar(codigoAeronave);
        if (!aeronave) {
            alert('Aeronave não encontrada.');
            return;
        }
        Relatorio.salvarRelatorio(aeronave, nomeCliente, dataEntrega);
        alert('Relatório gerado e salvo.');
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Gerar Relat\u00F3rio" }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsx("input", { type: "text", placeholder: "C\u00F3digo da Aeronave", value: codigoAeronave, onChange: (e) => setCodigoAeronave(e.target.value), required: true }), _jsx("input", { type: "text", placeholder: "Nome do Cliente", value: nomeCliente, onChange: (e) => setNomeCliente(e.target.value), required: true }), _jsx("input", { type: "date", placeholder: "Data de Entrega", value: dataEntrega, onChange: (e) => setDataEntrega(e.target.value), required: true }), _jsx("button", { type: "submit", children: "Gerar Relat\u00F3rio" })] })] }));
};
export default RelatorioComponent;
