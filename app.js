/* Funciones */

function crearNombreCompleto(nombre, apellido) {
    return `${nombre} ${apellido}`;
}

/* Recibir un plan */

function obtenerPrecio(plan){
    let precio;

    switch(plan){
        case "Starter":
            precio = "RD$1,499";
            break;

        case "Smarket Plus":
            precio = "RD$2,000";
            break;

        case "Business":
            precio = "RD$2,999";
            break;

        case "Enterprise":
            precio = "RD$5,999";
            break;

        default:
            precio = "No seleccionado";
    }

    return precio;
}

/* Validacion Email */

function validarEmail(email) {
    return email.includes("@");
}

/***********/
/* Eventos */
/***********/

const formulario = document.getElementById("formReservacion");
const nombreInput = document.getElementById("nombre");
const planSelect = document.getElementById("plan");

/*Cambiar texto mientras escribe*/

nombreInput.addEventListener("input", function(){
    this.style.borderColor = "#0e49b6";
});

/*Al seleccionar un plan*/

planSelect.addEventListener("change", function(){

    let precio = obtenerPrecio(this.value);

    console.log(
        "Precio seleccionado:",
        precio
    );

});



/*Evento click*/

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let email = document.getElementById("email").value;
    let telefono = document.getElementById("telefono").value;
    let plan = document.getElementById("plan").value;
    let mensaje = document.getElementById("mensaje").value;

    /*Validaciones*/

    if(!validarEmail(email)){
        alert("Ingrese un correo valido");

        return;
    }

    if(plan === ""){

        alert("Debe seleccionar un plan");

        return;
    }

    let cliente = crearNombreCompleto(nombre,apellido);

    let reserva = {

        cliente: cliente,

        email: email,

        telefono: telefono,

        plan: plan,

        precio: obtenerPrecio(plan),

        mensaje: mensaje

    };

    localStorage.setItem(
        "reservaSmarket",
        JSON.stringify(reserva)
    );

    /*DOM*/

    formulario.innerHTML = `<h2 style="color:#0e49b6;text-align:center">
        Reserva enviada!
    </h2>
    
    <p style="color:#333;text-align:center">
        Gracias ${cliente}.
        Tu plan ${plan} ha sido reservado.
    </p>
    
    `;

})