import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Teste } from '../Teste';
const TesteList = () => {
    const [testes, setTestes] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        setTestes(Teste.carregarTodos());
    }, []);
    const handleDelete = (index) => {
        if (window.confirm('Tem certeza que deseja excluir este teste?')) {
            const updated = testes.filter((_, i) => i !== index);
            localStorage.setItem('testes', JSON.stringify(updated, null, 2));
            setTestes(updated);
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Testes" }), _jsx(Link, { to: "/testes/novo", children: "Novo Teste" }), _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Tipo" }), _jsx("th", { children: "Resultado" }), _jsx("th", { children: "A\u00E7\u00F5es" })] }) }), _jsx("tbody", { children: testes.map((teste, index) => (_jsxs("tr", { children: [_jsx("td", { children: teste.tipo }), _jsx("td", { children: teste.resultado }), _jsxs("td", { children: [_jsx("button", { onClick: () => navigate(`/testes/editar/${index}`), children: "Editar" }), _jsx("button", { onClick: () => handleDelete(index), children: "Excluir" })] })] }, index))) })] })] }));
};
export default TesteList;
