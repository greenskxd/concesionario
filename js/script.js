
// LISTA DE COCHES
const coches = [
    {
        marca: "Tesla",
        modelo: "Tesla Model S",
        imagen: "img/tesla.jpeg"
    },
    {
        marca: "Audi",
        modelo: "Audi R8",
        imagen: "img/audi.jpeg"
    },
    {
        marca: "BMW",
        modelo: "BMW M5",
        imagen: "img/bmw.jpeg"
    },
    {
        marca: "Mercedes",
        modelo: "Mercedes Clase A",
        imagen: "img/mercedes.jpg"
    },
    {
        marca: "Ferrari",
        modelo: "Ferrari 488",
        imagen: "img/ferrari.jpeg"
    },
    {
        marca: "Lamborghini",
        modelo: "Lamborghini Huracán",
        imagen: "img/lamborghini.jpeg"
    },
    {
        marca: "Tesla",
        modelo: "Tesla Model 3",
        imagen: "img/tesla2.jpeg"
    },
    {
        marca: "Audi",
        modelo: "Audi RS6",
        imagen: "img/audi2.jpeg"
    }
];

// CONTENEDOR DE LOS COCHES
const contenedor = document.getElementById("coches");

// FUNCIÓN PARA MOSTRAR LOS COCHES
function mostrarCoches(lista) {

    contenedor.innerHTML = "";

    lista.forEach(coche => {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("coche");

        tarjeta.innerHTML = `
            <img src="${coche.imagen}" alt="${coche.modelo}">
            <h2>${coche.modelo}</h2>
        `;

        contenedor.appendChild(tarjeta);

    });

}

// MOSTRAR TODOS LOS COCHES AL INICIAR
mostrarCoches(coches);

// FILTRAR POR MARCA
const enlaces = document.querySelectorAll("nav a");

enlaces.forEach(enlace => {

    enlace.addEventListener("click", function(event) {

        event.preventDefault();

        const marcaSeleccionada = this.dataset.marca;

        const cochesFiltrados = coches.filter(coche => {
            return coche.marca === marcaSeleccionada;
        });

        mostrarCoches(cochesFiltrados);

    });

});
