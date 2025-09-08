function iniciar() {
    cajadtos = document.getElementById('cajadtos');
    let archivos = document.getElementById('archivos');
    archivos.addEventListener('change', procesar, false);
}

function procesar(e) {
    let archivos = e.target.files;
    cajadtos.innerHTML = '';

    let archivo = archivos[0];

    if (!archivo.type.match(/image.*/i)) {
        alert("Solo se permiten imágenes.");
        cajadtos.innerHTML = "No se seleccionó un archivo válido.";
        return;
    }

    let lector = new FileReader();

    lector.onloadstart = comenzar;
    lector.onprogress = estado;
    lector.onloadend = function() { mostrar(archivo, lector.result); };
    lector.readAsDataURL(archivo);
}

function comenzar() {
    cajadtos.innerHTML = '<progress value="0" max="100">0%</progress>';
}

function estado(e) {
    if (e.lengthComputable) {
        let por = parseInt((e.loaded / e.total) * 100);
        cajadtos.innerHTML = '<progress value="' + por + '" max="100">' + por + '%</progress>';
    }
}

function mostrar(archivo, urlImagen) {
    cajadtos.innerHTML = `
        <p><b>Nombre:</b> ${archivo.name}</p>
        <p><b>Tipo:</b> ${archivo.type}</p>
        <p><b>Tamaño:</b> ${archivo.size} bytes</p>
        <img src="${urlImagen}" alt="${archivo.name}" style="max-width: 100%; margin-top: 10px;">
    `;
}

window.addEventListener('load', iniciar, false);


