async function cargarPeliculas() {

  const res = await fetch('/peliculas');
  const peliculas = await res.json();

  const contenedor = document.getElementById('contenedorPeliculas');

  contenedor.innerHTML = '';

  peliculas.forEach(pelicula => {

    contenedor.innerHTML += `
      <div class="tarjeta">

        <img src="${pelicula.imagen}" alt="Poster">

        <div class="info">

          <h2>${pelicula.titulo}</h2>

          <p><strong>Género:</strong> ${pelicula.genero}</p>

          <p><strong>Año:</strong> ${pelicula.anio}</p>

          <div class="botones">

            <a href="${pelicula.trailer}" target="_blank" class="trailer">
              Ver trailer
            </a>

            <button class="editar"
              onclick="editarPelicula(
                ${pelicula.id},
                '${pelicula.titulo}',
                '${pelicula.genero}',
                '${pelicula.anio}',
                '${pelicula.imagen}',
                '${pelicula.trailer}'
              )">
              Editar
            </button>

            <button class="eliminar"
              onclick="eliminarPelicula(${pelicula.id})">
              Eliminar
            </button>

          </div>

        </div>

      </div>
    `;
  });

}

async function guardarPelicula() {

  const id = document.getElementById('peliculaId').value;

  const pelicula = {
    titulo: document.getElementById('titulo').value,
    genero: document.getElementById('genero').value,
    anio: document.getElementById('anio').value,
    imagen: document.getElementById('imagen').value,
    trailer: document.getElementById('trailer').value
  };

  if(id) {

    await fetch(`/peliculas/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(pelicula)
    });

  } else {

    await fetch('/peliculas', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(pelicula)
    });

  }

  limpiarFormulario();
  cargarPeliculas();
}

function editarPelicula(id, titulo, genero, anio, imagen, trailer) {

  document.getElementById('peliculaId').value = id;
  document.getElementById('titulo').value = titulo;
  document.getElementById('genero').value = genero;
  document.getElementById('anio').value = anio;
  document.getElementById('imagen').value = imagen;
  document.getElementById('trailer').value = trailer;
}

async function eliminarPelicula(id) {

  await fetch(`/peliculas/${id}`, {
    method: 'DELETE'
  });

  cargarPeliculas();
}

function limpiarFormulario() {

  document.getElementById('peliculaId').value = '';

  document.getElementById('titulo').value = '';
  document.getElementById('genero').value = '';
  document.getElementById('anio').value = '';
  document.getElementById('imagen').value = '';
  document.getElementById('trailer').value = '';
}

cargarPeliculas();