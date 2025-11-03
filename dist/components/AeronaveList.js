import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Aeronave } from '../Aeronave';
const AeronaveList = () => {
    const [aeronaves, setAeronaves] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        setAeronaves(Aeronave.carregarTodas());
    }, []);
    const handleDelete = (codigo) => {
        if (window.confirm('Tem certeza que deseja excluir esta aeronave?')) {
            const updated = aeronaves.filter(a => a.codigo !== codigo);
            localStorage.setItem('aeronaves', JSON.stringify(updated, null, 2));
            setAeronaves(updated);
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Aeronaves" }), _jsx(Link, { to: "/aeronaves/novo", children: "Nova Aeronave" }), _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "C\u00F3digo" }), _jsx("th", { children: "Modelo" }), _jsx("th", { children: "Tipo" }), _jsx("th", { children: "Capacidade" }), _jsx("th", { children: "Alcance" }), _jsx("th", { children: "A\u00E7\u00F5es" })] }) }), _jsx("tbody", { children: aeronaves.map(aeronave => (_jsxs("tr", { children: [_jsx("td", { children: aeronave.codigo }), _jsx("td", { children: aeronave.modelo }), _jsx("td", { children: aeronave.tipo }), _jsx("td", { children: aeronave.capacidade }), _jsx("td", { children: aeronave.alcance }), _jsxs("td", { children: [_jsx("button", { onClick: () => navigate(`/aeronaves/editar/${aeronave.codigo}`), children: "Editar" }), _jsx("button", { onClick: () => handleDelete(aeronave.codigo), children: "Excluir" })] })] }, aeronave.codigo))) })] })] }));
};
export default AeronaveList;
