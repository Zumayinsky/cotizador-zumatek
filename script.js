// 1. Poner la fecha automáticamente en español (Irapuato Style)
document.getElementById('fecha').innerText = new Date().toLocaleDateString('es-MX', { 
    day: 'numeric', month: 'long', year: 'numeric' 
});

// 2. Escuchar cuando escribes en los precios para sumar el total
document.addEventListener('input', function() {
    const inputsPrecio = document.querySelectorAll('.precio');
    let sumaTotal = 0;

    inputsPrecio.forEach(input => {
        let valor = parseFloat(input.value);
        if (!isNaN(valor)) {
            sumaTotal += valor;
        }
    });

    document.getElementById('gran-total').innerText = sumaTotal.toLocaleString('en-US'); 
});

// 3. Función para generar el PDF y descargarlo en el CELULAR
function generarPDF() {
    const contenido = document.getElementById("area-pdf");
    const nombreCliente = document.getElementById('cliente').value || "Zumatek_Cotizacion";

    // Configuración del PDF
    const opciones = {
        margin:       [10, 10],
        filename:     `${nombreCliente}_Zumatek.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 3, letterRendering: true, useCORS: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Ejecutar la magia
    html2pdf().set(opciones).from(contenido).save();
}