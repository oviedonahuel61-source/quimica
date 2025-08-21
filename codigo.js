<script>
document.addEventListener('DOMContentLoaded', () ={">"} {
    const btn = document.getElementById('showDifferencesBtn');
    const contentDiv = document.getElementById('differencesContent');

    const tableHTML = `
        <p style="font-weight: bold; font-size: 1.2em;">Principales Diferencias:</p>
        <table style="width: 100%; border-collapse: collapse; text-align: left;">
            <thead>
                <tr style="background-color: #2c3e50; color: #fff;">
                    <th style="padding: 8px; border: 1px solid #ddd;">Característica</th>
                    <th style="padding: 8px; border: 1px solid #ddd;">Célula Procariota</th>
                    <th style="padding: 8px; border: 1px solid #ddd;">Célula Eucariota</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;">Tamaño</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">Pequeña (1–10 µm)</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">Grande (10–100 µm)</td>
                </tr>
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;">Núcleo</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">Ausente</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">Presente</td>
                </tr>
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;">Orgánulos</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">No membranosos</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">Presentes y complejos</td>
                </tr>
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;">Ejemplos</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">Bacterias, Arqueas</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">Animales, Plantas, Hongos</td>
                </tr>
            </tbody>
        </table>
    `;

    btn.addEventListener('click', () => {
        const isVisible = contentDiv.classList.contains('visible');

        if (isVisible) {
            contentDiv.classList.remove('visible');
            setTimeout(() => {
                contentDiv.innerHTML = '';
            }, 500); // Espera a que termine la animación para vaciar
            btn.textContent = 'Mostrar Tabla Comparativa';
        } else {
            contentDiv.innerHTML = tableHTML;
            contentDiv.classList.add('visible');
            btn.textContent = 'Ocultar Tabla Comparativa';
        }
    });
});
</script>
