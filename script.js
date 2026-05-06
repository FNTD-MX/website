document.addEventListener('DOMContentLoaded', function() {
    // Inicializar el mapa centrado en México
    var map = L.map('mexico-map').setView([23.6345, -102.5528], 5);

    // Cargar los mosaicos de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
    }).addTo(map);

    // Definir un icono personalizado con los colores del FNTD
    var fntdIcon = L.divIcon({
        className: 'custom-div-icon',
        html: "<div style='background-color:#D62828;width:15px;height:15px;border-radius:50%;border:2px solid #D9C394;box-shadow:0 0 5px rgba(0,0,0,0.5);'></div>",
        iconSize: [15, 15],
        iconAnchor: [7, 7]
    });

    // Puntos de ejemplo de colectivas en lucha
    var colectivas = [
        { lat: 19.4326, lng: -99.1332, nombre: "CDMX - Movimiento de Transportistas Unidos" },
        { lat: 20.6597, lng: -103.3500, nombre: "Guadalajara - Red Transporte Justo" },
        { lat: 25.6866, lng: -100.3161, nombre: "Monterrey - Asamblea por la Movilidad" },
        { lat: 19.0414, lng: -98.2063, nombre: "Puebla - Colectiva Transita Seguro" },
        { lat: 16.7569, lng: -93.1292, nombre: "Tuxtla Gutiérrez - Frente de Usuarios" }
    ];

    colectivas.forEach(function(lugar) {
        L.marker([lugar.lat, lugar.lng], {icon: fntdIcon})
         .addTo(map)
         .bindPopup('<b>' + lugar.nombre + '</b><br>En resistencia activa.');
    });

    // Interacción simple con formulario de contacto
    const contactForm = document.querySelector('.contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('¡Gracias! Hemos recibido los datos de tu colectiva. Nos pondremos en contacto pronto para integrarlos al Frente.');
            contactForm.reset();
        });
    }

    // Interacción simple con formulario de subida de archivos
    const uploadForm = document.querySelector('.upload-form');
    const fileInput = document.getElementById('file-upload');
    const fileLabel = document.querySelector('.file-label');

    if(uploadForm && fileInput && fileLabel) {
        fileInput.addEventListener('change', function() {
            if(this.files && this.files.length > 0) {
                fileLabel.textContent = this.files[0].name;
                fileLabel.style.backgroundColor = '#e8f0fe';
            } else {
                fileLabel.textContent = 'Seleccionar Archivo';
                fileLabel.style.backgroundColor = 'var(--light-bg)';
            }
        });

        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if(fileInput.files.length > 0) {
                alert('Documento "' + fileInput.files[0].name + '" subido con éxito al archivo.');
                uploadForm.reset();
                fileLabel.textContent = 'Seleccionar Archivo';
                fileLabel.style.backgroundColor = 'var(--light-bg)';
            }
        });
    }

    // Scroll suave para los enlaces de navegación
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
