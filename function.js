console.group("Funciones Declarativas (o nombradas)");
    saludar(); //Funcione aunque esté en este lugar
    function saludar (){
        console.log("Hola (Función declarativa)\n");
    }
console.groupEnd()

console.group("Función de expresión");
    let despedir = function (){
        console.log("Adios :( (Expresión de función)\n");
    }
    despedir();
console.groupEnd();

console.group("Funciones de flecha");
    const sum = (a, b) => a + b;
    console.log(`Con flechas: ${sum(4, 5)}\n`)
console.groupEnd();

console.group("Funciones autoejecutables");
    (function(){
        console.log("Estoy ejecutandome solito apenas cargo\n");
    })();
console.groupEnd();

console.group("Funciones de callback");
    function proceso (callback){
        console.log("Procesando algo dentro de mí");
        callback();
    }
    proceso (() =>
    console.log("¡callback ejecutado!\n"));
console.groupEnd();

console.group("Funciones constructoras");
    function task (name) {
        this.name = name;
        this.successful = false;
    }
    let my_task = new task ("Investigar");
    console.log(`${my_task}\n`)
console.groupEnd();

console.group("Funciones asincronas");
    async function asin() {
        console.log("Iniciando...");
        await new Promise(res => setTimeout(res, 1000));
        console.log("Finalizado");
    }
    asin();
console.groupEnd("\n");

console.group("Funciones generadoras");
    function* pasos(){
        yield "Paso 1";
        yield "Paso 2";
        yield "Paso 3";
        yield "Paso 4";
    }
    let pss = pasos();
    console.log(pss.next().value);
console.groupEnd();

console.group("\nFunciones de método");
    let user = {
        name2: "Froshi", saludo2(){
            console.log(`Hola mi nombre creo que es ${this.name2}`);
        }
    };
    user.saludo2();
console.groupEnd();