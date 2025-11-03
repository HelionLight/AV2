import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Aeronave } from '../Aeronave';
import { Teste } from '../Teste';
import { TipoTeste, ResultadoTeste } from '../enums';
const AssociarTesteAeronave = () => {
    const [aeronaves, setAeronaves] = useState([]);
    const [codigoAeronave, setCodigoAeronave] = useState('');
    const [tipo, setTipo] = useState(TipoTeste.ELETRICO);
    const [resultado, setResultado] = useState(ResultadoTeste.APROVADO);
    const navigate = useNavigate();
    useEffect(() => {
        setAeronaves(Aeronave.carregarTodos());
    }, []);
    const handleSubmit = (e) => {
        e.preventDefault();
        const aeronave = Aeronave.carregar(codigoAeronave);
        if (aeronave) {
            const teste = new Teste(tipo, resultado);
            aeronave.adicionarTeste(teste);
            aeronave.salvar();
            alert('Teste associado à aeronave com sucesso!');
            navigate('/dashboard');
        }
        else {
            alert('Aeronave não encontrada.');
        }
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "Associar Teste \u00E0 Aeronave" }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsxs("div", { children: [_jsx("label", { children: "Aeronave:" }), _jsxs("select", { value: codigoAeronave, onChange: (e) => setCodigoAeronave(e.target.value), required: true, children: [_jsx("option", { value: "", children: "Selecione uma aeronave" }), aeronaves.map(aeronave => (_jsxs("option", { value: aeronave.codigo, children: [aeronave.modelo, " (", aeronave.codigo, ")"] }, aeronave.codigo)))] })] }), _jsxs("div", { children: [_jsx("label", { children: "Tipo do Teste:" }), _jsxs("select", { value: tipo, onChange: (e) => setTipo(e.target.value), children: [_jsx("option", { value: TipoTeste.ELETRICO, children: "El\u00E9trico" }), _jsx("option", { value: TipoTeste.HIDRAULICO, children: "Hidr\u00E1ulico" }), _jsx("option", { value: TipoTeste.AERODINAMICO, children: "Aerodin\u00E2mico" })] })] }), _jsxs("div", { children: [_jsx("label", { children: "Resultado:" }), _jsxs("select", { value: resultado, onChange: (e) => setResultado(e.target.value), children: [_jsx("option", { value: ResultadoTeste.APROVADO, children: "Aprovado" }), _jsx("option", { value: ResultadoTeste.REPROVADO, children: "Reprovado" })] })] }), _jsx("button", { type: "submit", children: "Associar" }), _jsx("button", { type: "button", onClick: () => navigate('/dashboard'), children: "Cancelar" })] })] }));
};
export default AssociarTesteAeronave;
