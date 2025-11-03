import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Funcionario } from '../Funcionario';
const FuncionarioList = () => {
    const [funcionarios, setFuncionarios] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        setFuncionarios(Funcionario.carregarTodos());
    }, []);
    const handleDelete = (usuario) => {
        if (window.confirm('Tem certeza que deseja excluir este funcionário?')) {
            const updated = funcionarios.filter(f => f.usuario !== usuario);
            localStorage.setItem('funcionarios', JSON.stringify(updated, null, 2));
            setFuncionarios(updated);
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Funcion\u00E1rios" }), _jsx(Link, { to: "/funcionarios/novo", children: "Novo Funcion\u00E1rio" }), _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Nome" }), _jsx("th", { children: "Usu\u00E1rio" }), _jsx("th", { children: "N\u00EDvel de Permiss\u00E3o" }), _jsx("th", { children: "A\u00E7\u00F5es" })] }) }), _jsx("tbody", { children: funcionarios.map(funcionario => (_jsxs("tr", { children: [_jsx("td", { children: funcionario.nome }), _jsx("td", { children: funcionario.usuario }), _jsx("td", { children: funcionario.nivelPermissao }), _jsxs("td", { children: [_jsx("button", { onClick: () => navigate(`/funcionarios/editar/${funcionario.usuario}`), children: "Editar" }), _jsx("button", { onClick: () => handleDelete(funcionario.usuario), children: "Excluir" })] })] }, funcionario.usuario))) })] })] }));
};
export default FuncionarioList;
