import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Peca } from '../Peca';
const PecaList = () => {
    const [pecas, setPecas] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        setPecas(Peca.carregarTodas());
    }, []);
    const handleDelete = (nome, fornecedor) => {
        if (window.confirm('Tem certeza que deseja excluir esta peça?')) {
            const updated = pecas.filter(p => !(p.nome === nome && p.fornecedor === fornecedor));
            localStorage.setItem('pecas', JSON.stringify(updated, null, 2));
            setPecas(updated);
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Pe\u00E7as" }), _jsx(Link, { to: "/pecas/novo", children: "Nova Pe\u00E7a" }), _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Nome" }), _jsx("th", { children: "Tipo" }), _jsx("th", { children: "Fornecedor" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "A\u00E7\u00F5es" })] }) }), _jsx("tbody", { children: pecas.map(peca => (_jsxs("tr", { children: [_jsx("td", { children: peca.nome }), _jsx("td", { children: peca.tipo }), _jsx("td", { children: peca.fornecedor }), _jsx("td", { children: peca.status }), _jsxs("td", { children: [_jsx("button", { onClick: () => navigate(`/pecas/editar/${peca.nome}/${peca.fornecedor}`), children: "Editar" }), _jsx("button", { onClick: () => handleDelete(peca.nome, peca.fornecedor), children: "Excluir" })] })] }, `${peca.nome}-${peca.fornecedor}`))) })] })] }));
};
export default PecaList;
