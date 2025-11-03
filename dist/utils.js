export const loadInitialData = () => {
    // Load aeronaves
    if (!localStorage.getItem('aeronaves')) {
        fetch('/data/aeronaves.json')
            .then(response => response.json())
            .then(data => {
            localStorage.setItem('aeronaves', JSON.stringify(data, null, 2));
        })
            .catch(error => console.error('Error loading aeronaves:', error));
    }
    // Load funcionarios
    if (!localStorage.getItem('funcionarios')) {
        fetch('/data/funcionarios.json')
            .then(response => response.json())
            .then(data => {
            localStorage.setItem('funcionarios', JSON.stringify(data, null, 2));
        })
            .catch(error => console.error('Error loading funcionarios:', error));
    }
    // Initialize empty arrays for other entities if not exist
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
};
