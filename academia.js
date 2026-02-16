// 🏆 Desafío 2: Academia de los avenlleerssss 
// Objetivo: Manejo avanzado de arrays (filtros), funciones de flecha y actualización de propiedades en objetos.

// 📝 Enunciado

// Tienes el siguiente array de objetos:

// const heroes = [
// { nombre: "Iron Man", nivel: 5, equipo: "Avengers" },
// { nombre: "Batman", nivel: 4, equipo: "Justice League" },
// { nombre: "Thor", nivel: 8, equipo: "Avengers" },
// { nombre: "Spider-Man", nivel: 3, equipo: "Avengers" }
// ];

// Crea una función que filtre y devuelva en un nuevo array solo a los héroes que pertenecen al equipo "Avengers".Crea otra función llamada subirNivel que reciba el nombre de un héroe y aumente su nivel en +1.Muestra el array final en la consola para verificar los cambios.

// Debes subirlo a un proyecto en tu Github (aprovechen para usar ramas)

// Array de héroes
const heroes = [
    { nombre: "Iron Man", nivel: 5, equipo: "Avengers" },                
    { nombre: "Batman", nivel: 4, equipo: "Justice League" },
    { nombre: "Thor", nivel: 8, equipo: "Avengers" },
    { nombre: "Spider-Man", nivel: 3, equipo: "Avengers" }  
];

// Función para filtrar héroes del equipo "Avengers"
const filtrarAvengers = () => {
    return heroes.filter(heroe => heroe.equipo === "Avengers");
};

// Función para subir el nivel de un héroe
const subirNivel = (nombreHeroe) => {
    const heroe = heroes.find(h => h.nombre === nombreHeroe);
    if (heroe) {
        heroe.nivel += 1;
        console.log(`El nivel de ${heroe.nombre} ha sido aumentado a ${heroe.nivel}.`);
    } else {
        console.log(`Héroe ${nombreHeroe} no encontrado.`);
    }
};

// Filtrar y mostrar los Avengers
const avengers = filtrarAvengers();
console.log("Héroes del equipo Avengers:", avengers);

// Subir el nivel de Thor
subirNivel("Thor");

// Mostrar el array final para verificar los cambios
console.log("Array final de héroes:", heroes);