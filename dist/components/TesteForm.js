import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Teste } from '../Teste';
import { TipoTeste, ResultadoTeste } from '../enums';
const TesteForm = () => {
    const [tipo, setTipo] = useState(TipoTeste.ELETRICO);
    const [resultado, setResultado] = useState(ResultadoTeste.APROVADO);
    const navigate = useNavigate();
    const { index } = useParams();
    const isEdit = !!index;
    useEffect(() => {
        if (isEdit && index) {
            const testes = Teste.carregarTodos();
            const teste = testes[parseInt(index)];
            if (teste) {
                setTipo(teste.tipo);
                setResultado(teste.resultado);
            }
        }
    }, [index, isEdit]);
    const handleSubmit = (e) => {
        e.preventDefault();
        const teste = new Teste(tipo, resultado);
        if (isEdit && index) {
            const testes = Teste.carregarTodos();
            testes[parseInt(index)] = teste;
            localStorage.setItem('testes', JSON.stringify(testes, null, 2));
        }
        else {
            teste.salvar();
        }
        navigate('/testes');
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: isEdit ? 'Editar Teste' : 'Novo Teste' }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsxs("div", { children: [_jsx("label", { children: "Tipo:" }), _jsxs("select", { value: tipo, onChange: (e) => setTipo(e.target.value), children: [_jsx("option", { value: TipoTeste.ELETRICO, children: "El\u00E9trico" }), _jsx("option", { value: TipoTeste.HIDRAULICO, children: "Hidr\u00E1ulico" }), _jsx("option", { value: TipoTeste.AERODINAMICO, children: "Aerodin\u00E2mico" })] })] }), _jsxs("div", { children: [_jsx("label", { children: "Resultado:" }), _jsxs("select", { value: resultado, onChange: (e) => setResultado(e.target.value), children: [_jsx("option", { value: ResultadoTeste.APROVADO, children: "Aprovado" }), _jsx("option", { value: ResultadoTeste.REPROVADO, children: "Reprovado" })] })] }), _jsx("button", { type: "submit", children: "Salvar" }), _jsx("button", { type: "button", onClick: () => navigate('/testes'), children: "Cancelar" })] })] }));
};
export default TesteForm;
