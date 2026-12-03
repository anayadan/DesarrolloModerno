console.log("Hola clase número 1");

/*
let estudiando = true;
const cursos = ["HTML", "CSS", "JS", "React"];
const personas = 
  {
    nombre: "Juan", edad: 36, estudiando: true, ciudad: Mexico,  cursos: ["HTML", "CSS", "JS", "React"]

console.log(personas);
*/
 
// Spread operator

const frutas = ["manzana", "pera", "platano", "fresa", "kiwi"];
const masfrutas = [...frutas,"sandia", "melon", "coco", "mango", "papaya"];

console.log(masfrutas);

//Metodos de arreglos

const productos = [
  {nombre: "camisa", precio: 20},
  {nombre: "pantalon", precio: 30},
  {nombre: "zapatos", precio: 50},
  {nombre: "sombrero", precio: 10},
  {nombre: "teclados", precio: 12}
];

const nombres = productos.map((producto) => producto.nombre);
const preciosBaratos = productos.filter((producto) => producto.precio < 20);
const teclados = productos.find((producto) => producto.nombre === "teclados");

console.log(nombres);
console.log(preciosBaratos);
console.log(teclados);

