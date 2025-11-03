import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Funcionario } from '../Funcionario';
const Login = () => {
    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');
    const navigate = useNavigate();
    useEffect(() => {
        // Load initial data if not present
        if (!localStorage.getItem('funcionarios')) {
            const initialFuncionarios = [
                {
                    id: '1',
                    nome: 'Admin',
                    telefone: '123456789',
                    endereco: 'Rua Admin',
                    usuario: 'admin',
                    senha: 'admin',
                    nivelPermissao: 'ADMINISTRADOR'
                }
            ];
            localStorage.setItem('funcionarios', JSON.stringify(initialFuncionarios, null, 2));
        }
        if (!localStorage.getItem('aeronaves')) {
            const initialAeronaves = [
                {
                    codigo: '1',
                    modelo: 'b22',
                    tipo: 'MILITAR',
                    capacidade: 14,
                    alcance: 20,
                    pecas: [],
                    etapas: [],
                    testes: []
                }
            ];
            localStorage.setItem('aeronaves', JSON.stringify(initialAeronaves, null, 2));
        }
        // Add empty arrays for other entities if needed
        if (!localStorage.getItem('pecas')) {
            localStorage.setItem('pecas', JSON.stringify([], null, 2));
        }
        if (!localStorage.getItem('etapas')) {
            localStorage.setItem('etapas', JSON.stringify([], null, 2));
        }
        if (!localStorage.getItem('testes')) {
            localStorage.setItem('testes', JSON.stringify([], null, 2));
        }
        if (!localStorage.getItem('relatorios')) {
            localStorage.setItem('relatorios', JSON.stringify([], null, 2));
        }
    }, []);
    const handleLogin = (e) => {
        e.preventDefault();
        const funcionarios = Funcionario.carregarTodos();
        const user = funcionarios.find(f => f.usuario === usuario && f.senha === senha);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            navigate('/dashboard');
        }
        else {
            alert('Usuário ou senha inválidos');
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Login" }), _jsxs("form", { onSubmit: handleLogin, children: [_jsx("input", { type: "text", placeholder: "Usu\u00E1rio", value: usuario, onChange: (e) => setUsuario(e.target.value), required: true }), _jsx("input", { type: "password", placeholder: "Senha", value: senha, onChange: (e) => setSenha(e.target.value), required: true }), _jsx("button", { type: "submit", children: "Entrar" })] })] }));
};
export default Login;
