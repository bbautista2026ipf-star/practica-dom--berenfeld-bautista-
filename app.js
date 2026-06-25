const personajes = [
  {
    id: 1,
    nombre: "A-Bomb",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/1-a-bomb.jpg",
  },
  {
    id: 2,
    nombre: "Abe Sapien",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/2-abe-sapien.jpg",
  },
  {
    id: 3,
    nombre: "Abin Sur",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/3-abin-sur.jpg",
  },
  {
    id: 4,
    nombre: "Abomination",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/4-abomination.jpg",
  },
  {
    id: 5,
    nombre: "Abraxas",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/5-abraxas.jpg",
  },
];

const contenedorGaleria = document.getElementById("galeria-superheroes");
const inputBusqueda = document.getElementById("input-busqueda");
const btnBuscar = document.getElementById("btn-buscar");

const renderizarPersonajes = (listaPersonajes) => {
  contenedorGaleria.innerHTML = "";

  listaPersonajes.forEach((personaje) => {
    const { nombre, imagen } = personaje;

    const colDiv = document.createElement("div");
    colDiv.classList.add("col");

    colDiv.innerHTML = `
      <div class="card shadow-sm h-100 super-card">
        <img src="${imagen}" class="card-img-top" alt="${nombre}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title text-center mb-0">${nombre}</h5>
          </div>
      </div>
    `;

    contenedorGaleria.appendChild(colDiv);
  });
};

const filtrarPersonajes = () => {
  const terminoBusqueda = inputBusqueda.value.toLowerCase().trim();

  const personajesFiltrados = personajes.filter((personaje) =>
    personaje.nombre.toLowerCase().includes(terminoBusqueda),
  );

  renderizarPersonajes(personajesFiltrados);
};

btnBuscar.addEventListener("click", filtrarPersonajes);

inputBusqueda.addEventListener("input", filtrarPersonajes);

renderizarPersonajes(personajes);
