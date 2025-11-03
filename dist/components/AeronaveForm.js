import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Aeronave } from '../Aeronave';
import { TipoAeronave } from '../enums';
const AeronaveForm = () => {
    const { codigo } = useParams();
    const [formData, setFormData] = useState({
        codigo: '',
        modelo: '',
        tipo: TipoAeronave.COMERCIAL,
        capacidade: 0,
        alcance: 0
    });
    const navigate = useNavigate();
    useEffect(() => {
        if (codigo) {
            const aeronave = Aeronave.carregar(codigo);
            if (aeronave) {
                setFormData({
                    codigo: aeronave.codigo,
                    modelo: aeronave.modelo,
                    tipo: aeronave.tipo,
                    capacidade: aeronave.capacidade,
                    alcance: aeronave.alcance
                });
            }
        }
    }, [codigo]);
    const handleSubmit = (e) => {
        e.preventDefault();
        const aeronave = new Aeronave(formData.codigo, formData.modelo, formData.tipo, formData.capacidade, formData.alcance);
        aeronave.salvar();
        navigate('/aeronaves');
    };
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'capacidade' || name === 'alcance' ? parseInt(value) : value
        }));
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: codigo ? 'Editar Aeronave' : 'Nova Aeronave' }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsx("input", { type: "text", name: "codigo", placeholder: "C\u00F3digo", value: formData.codigo, onChange: handleChange, required: true, disabled: !!codigo }), _jsx("input", { type: "text", name: "modelo", placeholder: "Modelo", value: formData.modelo, onChange: handleChange, required: true }), _jsxs("select", { name: "tipo", value: formData.tipo, onChange: handleChange, children: [_jsx("option", { value: TipoAeronave.COMERCIAL, children: "Comercial" }), _jsx("option", { value: TipoAeronave.MILITAR, children: "Militar" })] }), _jsx("input", { type: "number", name: "capacidade", placeholder: "Capacidade", value: formData.capacidade, onChange: handleChange, required: true }), _jsx("input", { type: "number", name: "alcance", placeholder: "Alcance", value: formData.alcance, onChange: handleChange, required: true }), _jsx("button", { type: "submit", children: "Salvar" })] })] }));
};
export default AeronaveForm;
