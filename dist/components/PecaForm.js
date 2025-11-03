import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Peca } from '../Peca';
import { TipoPeca, StatusPeca } from '../enums';
const PecaForm = () => {
    const { nome, fornecedor } = useParams();
    const [formData, setFormData] = useState({
        nome: '',
        tipo: TipoPeca.NACIONAL,
        fornecedor: '',
        status: StatusPeca.EM_PRODUCAO
    });
    const navigate = useNavigate();
    useEffect(() => {
        if (nome && fornecedor) {
            const peca = Peca.carregar(nome, fornecedor);
            if (peca) {
                setFormData({
                    nome: peca.nome,
                    tipo: peca.tipo,
                    fornecedor: peca.fornecedor,
                    status: peca.status
                });
            }
        }
    }, [nome, fornecedor]);
    const handleSubmit = (e) => {
        e.preventDefault();
        const peca = new Peca(formData.nome, formData.tipo, formData.fornecedor, formData.status);
        peca.salvar();
        navigate('/pecas');
    };
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: nome ? 'Editar Peça' : 'Nova Peça' }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsx("input", { type: "text", name: "nome", placeholder: "Nome", value: formData.nome, onChange: handleChange, required: true, disabled: !!nome }), _jsxs("select", { name: "tipo", value: formData.tipo, onChange: handleChange, children: [_jsx("option", { value: TipoPeca.NACIONAL, children: "Nacional" }), _jsx("option", { value: TipoPeca.IMPORTADA, children: "Importada" })] }), _jsx("input", { type: "text", name: "fornecedor", placeholder: "Fornecedor", value: formData.fornecedor, onChange: handleChange, required: true, disabled: !!fornecedor }), _jsxs("select", { name: "status", value: formData.status, onChange: handleChange, children: [_jsx("option", { value: StatusPeca.EM_PRODUCAO, children: "Em Produ\u00E7\u00E3o" }), _jsx("option", { value: StatusPeca.EM_TRANSPORTE, children: "Em Transporte" }), _jsx("option", { value: StatusPeca.PRONTA, children: "Pronta" })] }), _jsx("button", { type: "submit", children: "Salvar" })] })] }));
};
export default PecaForm;
