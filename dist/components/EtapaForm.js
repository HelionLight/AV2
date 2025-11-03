import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Etapa } from '../Etapa';
import { StatusEtapa } from '../enums';
const EtapaForm = () => {
    const { nome } = useParams();
    const [formData, setFormData] = useState({
        nome: '',
        prazo: '',
        status: StatusEtapa.PENDENTE
    });
    const navigate = useNavigate();
    useEffect(() => {
        if (nome) {
            const etapa = Etapa.carregar(nome);
            if (etapa) {
                setFormData({
                    nome: etapa.nome,
                    prazo: etapa.prazo,
                    status: etapa.status
                });
            }
        }
    }, [nome]);
    const handleSubmit = (e) => {
        e.preventDefault();
        const etapa = new Etapa(formData.nome, formData.prazo, formData.status);
        etapa.salvar();
        navigate('/etapas');
    };
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: nome ? 'Editar Etapa' : 'Nova Etapa' }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsx("input", { type: "text", name: "nome", placeholder: "Nome", value: formData.nome, onChange: handleChange, required: true, disabled: !!nome }), _jsx("input", { type: "text", name: "prazo", placeholder: "Prazo", value: formData.prazo, onChange: handleChange, required: true }), _jsxs("select", { name: "status", value: formData.status, onChange: handleChange, children: [_jsx("option", { value: StatusEtapa.PENDENTE, children: "Pendente" }), _jsx("option", { value: StatusEtapa.ANDAMENTO, children: "Em Andamento" }), _jsx("option", { value: StatusEtapa.CONCLUIDA, children: "Conclu\u00EDda" })] }), _jsx("button", { type: "submit", children: "Salvar" })] })] }));
};
export default EtapaForm;
