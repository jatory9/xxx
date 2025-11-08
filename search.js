document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('.fo');
    const loadingElement = document.getElementById('jujutsu');

    let currentController = null;

    const handleSearch = debounce(async (input) => {
        const search = input.value.trim();

        // 🔹 Asegura que el contenedor correcto existe
        const resultContainer = document.getElementById(
            input.dataset.search === 'desko' ? 'conResu' : 'conSearhMobile'
        );

        if (search.length > 2) {
            if (currentController) currentController.abort();
            currentController = new AbortController();

            // Mostrar loader dentro del input
            loadingElement.innerHTML = '<img style="width:100%;" id="lodComen" src="image/load.gif" alt="Cargando..."/>';
            loadingElement.classList.add('active');

            try {
                const formData = new FormData();
                formData.append('search', search);

                const response = await fetch('./search.php', {
                    method: 'POST',
                    body: formData,
                    signal: currentController.signal,
                    credentials: 'same-origin'
                });

                if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

                const resultado = await response.text();

                // Muestra resultados debajo del input
                resultContainer.innerHTML = resultado.length >= 2
                    ? resultado
                    : '<li style="padding:10px;">No se encontraron resultados</li>';

                resultContainer.classList.add('active');
            } catch (err) {
                if (err.name !== 'AbortError') {
                    resultContainer.innerHTML = '<li style="padding:10px; font-size:14px;">Conexión inestable</li>';
                }
            } finally {
                loadingElement.innerHTML = '';
                loadingElement.classList.remove('active');
            }
        } else {
            resultContainer.innerHTML = '';
            resultContainer.classList.remove('active');
        }
    }, 400);

    inputs.forEach(input => {
        input.addEventListener('keyup', () => handleSearch(input));
        input.addEventListener('click', (event) => event.stopPropagation());
    });

    // 🔹 Cerrar resultados al hacer clic fuera
    document.addEventListener('click', (event) => {
        const resultados = document.getElementById('conResu');
        inputs.forEach(input => {
            const resultContainer = document.getElementById(
                input.dataset.search === 'desko' ? 'conResu' : 'conSearhMobile'
            );
            if (!input.contains(event.target) && (!resultados || !resultados.contains(event.target))) {
                resultContainer.innerHTML = '';
                resultContainer.classList.remove('active');
            }
        });
    });
});

function debounce(func, wait = 400) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}
