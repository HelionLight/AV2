import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Funcionario } from '../Funcionario';
import { NivelPermissao } from '../enums';
const FuncionarioForm = () => {
    const { usuario } = useParams();
    const [formData, setFormData] = useState({
        nome: '',
        usuario: '',
        senha: '',
        nivelPermissao: NivelPermissao.OPERADOR
    });
    const navigate = useNavigate();
    useEffect(() => {
        if (usuario) {
            const funcionario = Funcionario.carregarTodos().find(f => f.usuario === usuario);
            if (funcionario) {
                setFormData({
                    nome: funcionario.nome,
                    usuario: funcionario.usuario,
                    senha: '', // Don't show password
                    nivelPermissao: funcionario.nivelPermissao
                });
            }
        }
    }, [usuario]);
    const handleSubmit = (e) => {
        e.preventDefault();
        const id = usuario ? Funcionario.carregarTodos().find(f => f.usuario === usuario)?.id || Date.now().toString() : Date.now().toString();
        const funcionario = new Funcionario(id, formData.nome, '', '', formData.usuario, formData.senha || 'default', formData.nivelPermissao);
        funcionario.salvar();
        navigate('/funcionarios');
    };
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: usuario ? 'Editar Funcionário' : 'Novo Funcionário' }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsx("input", { type: "text", name: "nome", placeholder: "Nome", value: formData.nome, onChange: handleChange, required: true }), _jsx("input", { type: "text", name: "usuario", placeholder: "Usu\u00E1rio", value: formData.usuario, onChange: handleChange, required: true, disabled: !!usuario }), _jsx("input", { type: "password", name: "senha", placeholder: "Senha", value: formData.senha, onChange: handleChange, required: !usuario }), _jsxs("select", { name: "nivelPermissao", value: formData.nivelPermissao, onChange: handleChange, children: [_jsx("option", { value: NivelPermissao.OPERADOR, children: "Operador" }), _jsx("option", { value: NivelPermissao.ENGENHEIRO, children: "Engenheiro" }), _jsx("option", { value: NivelPermissao.ADMINISTRADOR, children: "Administrador" })] }), _jsx("button", { type: "submit", children: "Salvar" })] })] }));
};
export default FuncionarioForm;
