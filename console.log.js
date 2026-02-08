/*------------console.log(): Es el comando universal, imprime cualquier tipo de dato------------*/
console.log('console.log()');
let nombre = 'Froshi';
let edad = 24;
console.log(`Mi nombre es ${nombre} y tengo ${edad} años`);
console.log('////////////////////////////////////////////////////');
/*------------console.info(): Se usa para mostar mensaje informativos, su utilidad se vé cuando programas para el navegador ya que en la consola se comporta exactamente igual que el "console.log()"------------*/
console.log('console.info()');
let softUpd = 'El sistema ha agregado los archivos correctamente';
let version = 'versión 19.0.21.';
console.info(`${softUpd}\n${version}`);
console.log('////////////////////////////////////////////////////');

/*------------console.warn(): Este lanza advertencias, se usa cuando algo en el codigo no es un error fatal------------*/
console.log('console.warn()');
let ms = 200;
if (ms < 200 ){
    console.warn(`Conexión estable\nping actual: ${ms}ms`)
} else{
    console.warn(`Conexión inestable\nping actual: ${ms}`)
}
console.log('////////////////////////////////////////////////////');

/*------------console.error(): Se usa para reportar fallas críticas------------*/
console.log('console.error()');
let acces = false;
if (acces){
    console.log(`Acceso concedido`)
} else{
    console.error(`Acceso denegado`)
}
console.log('////////////////////////////////////////////////////');

/*------------console.table(): Toma datos complejos com0 objetos o listas de objetos y los organiza en una tabla con columnas y filas------------*/
console.log('console.table()');
let comida = [
    {comida: "Tofu", caliente: "Sí"},
    {comida: "Sushi", caliente: "No"},
    {comida: "Ramen", caliente: "Un sí no es suficiente para describir lo caliente que está"}
];
console.table(comida);
console.log('////////////////////////////////////////////////////');

/*------------console.dir(): Parecido al console.log(). El console.dir() está diseñado para mostrar una lista interactiva de las propiedades de un objeto. Puedes ejecutarlo en la consola del navegador para una mejor visualización------------*/
console.log('console.dir()');
console.dir(comida);
console.log('////////////////////////////////////////////////////');

/*------------console.dirxml(): Se usa para mostrar la estructura XML o HTML de un objeto. Funcionará si se prueba en ka consola de un navegador------------*/
console.log('console.dirxml()');
try {
    console.dirxml(document.body);
} catch (error) {
    console.log('No Funcionará si no estamos en un navegador')
}
console.log('////////////////////////////////////////////////////');

/*------------console.assert(): Solo escribe en la consola algo que sale mal------------*/
console.log('console.assert()');
let old = 16;
console.assert(old >= 18, 'Error, es menor de 18');
console.log('////////////////////////////////////////////////////');

/*------------console.count() y console.countReset(): Sirve para llevar la cuenta de cuántas veces se ejecuta una parte de tu código, el console.countReset() reinicia este conteo------------*/
function saludar (name){
    console.count("Saludos hechos hoy");
    return(`Hola ${name}`);
}
saludar("Froshi");
saludar("Pixmn");
saludar("Froshi iuri");
saludar("liri riul");
/*Ahora reiniciamos con el console.countReset()*/
console.countReset("Saludos hechos hoy");
saludar ("clerix");
console.log('////////////////////////////////////////////////////');

/*------------console.group(), console.groupCollapsed(), console.groupEnd(): Estos métodos meten varios logs dentro de una carpeta o pestaña desplegable------------*/
console.group("Registro de logs, solo 2");
    console.log("Froshi 1");
    console.log("Froshi 2");
console.groupEnd();
console.groupCollapsed("Registro de logs pero ahora colapsado, los mismos 2");
    console.log("Froshi 1");
    console.log("Froshi 2");
console.groupEnd();
console.log('////////////////////////////////////////////////////');

/*------------console.time(), console.timeLog(), console.timeEnd(): Miden el tiempo en el que algo se hace, sea un bucle o una carga de dato------------*/
console.time("Temporizador")
for (let i = 0; i < 100000; i++){}
console.timeLog("Temporizador")
console.timeEnd("Temporizador")
console.log('////////////////////////////////////////////////////');

/*------------console.trace(): Imprimer un rastreo de la pila de llamadas, basicamente muestra el camino que recorrió el codigo hasta donde se puso el trace------------*/
function txt1(){
    txt2();
}
function txt2(){
    txt3();
}
function txt3(){
    console.log("Se llegó a la función txt3");
    console.trace("Rastreo");
}
txt1();
console.log('////////////////////////////////////////////////////');


/*------------console.clear(): Básicamente limpia la consola, se visualiza mejor en la consola del navegador------------*/
console.clear();
console.log('////////////////////////////////////////////////////');

/*------------console.profile(), console.profileEnd() y console.timeStamp(): esta diseñado para las herramientas perfomance en el navegador------------*/
console.profile("Análisis de perfilado de cpu");
console.timeStamp("se agregó una marca de tiempo de rendimiento. El proceso ha comenzado");
for (let j = 0; j < 10; j++){}
console.profileEnd("Análisis de perfilado de cpu")
console.log('////////////////////////////////////////////////////');

/*------------console.memory: No lleva paréntesis por lo que no es una función que se ejecuta sino que consultas, funciona bien si lo haces desde la consola del navegador------------*/
try {
    console.log("Datos de la memoria: ");
    console.log(console.memory);
} catch (error) {
    console.log("console.memory no está disponible en este entorno");
}
console.log('////////////////////////////////////////////////////');

/*------------console.exception(): Imprime errores de una forma especifica, hoy en día es igual que usar console.error()------------*/
try {
    console.exception("...")
} catch (error) {
    console.log("Es muy antiguo")
}
console.log('////////////////////////////////////////////////////');

/*------------console.conntext(): Sirve para crear una instancia en la consola con una condición específica, no sirve en algunas partes ya que es muy nuevo------------*/
console.context()
console.log('////////////////////////////////////////////////////');

/*------------console.screenshot(): Captura imagenes de lo que se vé en pantalla. Lo más probable es que no funcione------------*/
try {
    console.screenshot();
} catch (error) {
    console.log("Si ves esto es porque no sirvió en console.screenshot() :(")
}