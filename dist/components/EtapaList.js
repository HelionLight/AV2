import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Etapa } from '../Etapa';
const EtapaList = () => {
    const [etapas, setEtapas] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        setEtapas(Etapa.carregarTodas());
    }, []);
    const handleDelete = (nome) => {
        if (window.confirm('Tem certeza que deseja excluir esta etapa?')) {
            const updated = etapas.filter(e => e.nome !== nome);
            localStorage.setItem('etapas', JSON.stringify(updated, null, 2));
            setEtapas(updated);
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Etapas" }), _jsx(Link, { to: "/etapas/novo", children: "Nova Etapa" }), _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Nome" }), _jsx("th", { children: "Prazo" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "A\u00E7\u00F5es" })] }) }), _jsx("tbody", { children: etapas.map((etapa) => (_jsxs("tr", { children: [_jsx("td", { children: etapa.nome }), _jsx("td", { children: etapa.prazo }), _jsx("td", { children: etapa.status }), _jsxs("td", { children: [_jsx("button", { onClick: () => navigate(`/etapas/editar/${etapa.nome}`), children: "Editar" }), _jsx("button", { onClick: () => handleDelete(etapa.nome), children: "Excluir" })] })] }, etapa.nome))) })] })] }));
};
export default EtapaList;
