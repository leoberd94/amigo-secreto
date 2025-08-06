// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = [];

function agregarAmigo(){
    // llamamos el input para poder ingresar los datos 
    let campo = document.getElementById("amigo");
    // nombre serala variable que vamos a utilizar para guardar los nombres
    let nombre = campo.value;
    //aqui vamos a ver que el nombre no este vacio
    if (nombre != '') {
        //el push para meter los nombres dentro del array
        listaAmigos.push(nombre);
        // igualamos campo.value a un string vacio para que se borre en el espacio donde va el nombre y quede en blanco ppara ingresar el otro nombre
        campo.value = '';
        // revisar por consola si ingresan los nombres
        console.log(listaAmigos);
       
    }else{
        //alerta por si no escribiste un nombre y te indique que ingreses nombres
        alert(`por favor digita nombre de amigo a ingresar`);
    }
    mostrarLista();
}
function mostrarLista() {
    // aqui vamos a utilizar lista para traer nuestra lista por getelementbyid 
    let list= document.getElementById("listaAmigos");
    //aqui vamos a limpiar la lista pra que no se dupliquen los nombres 
    list.innerHTML = "";

    //vamos a recorrer el arreglo o la lista y crear <li> por cada amigo ingresado
    for(let i = 0 ; i < listaAmigos.length ; i++){
        let item = document.createElement("li");
        item.textContent = listaAmigos[i];
        list.appendChild(item);
    }     
}

function sortearAmigo(){
    let resultado = document.getElementById("resultado")
    //limpiar por sorteo
    
    //vemos si la lista esta vacio y si lo esta hay un mensaje de que no hay amigos para sortear 
    if (listaAmigos.length !== 0) {
        resultado.innerHTML = "";
        //generar un indeice aleatorio entre lista de amigos y 0
        let amigoSorteado = Math.floor(Math.random() * listaAmigos.length);
        // aqui guardamos el amigo sorteado el que te salio para mostrarlo
        let amigoSeleccionado = listaAmigos[amigoSorteado];

        document.getElementById("resultado").innerHTML= `el amigo secreto que te toco es ${amigoSeleccionado}`;
        return;
    }else{
        
        let li = document.createElement("li");
        if (agregarAmigo() == 0) {
            li.textContent = "agrega amigos a la lista"
        }
        
        resultado.appendChild(li);
        
        return;
    }



    
        
    
   


    }
agregarAmigo();
sortearAmigo();

