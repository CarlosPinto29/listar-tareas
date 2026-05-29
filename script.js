const nombreInput = document.querySelector('#name')
const botonPost = document.querySelector('#btn-post')
const contenedorPublicaciones = document.querySelector('#contenedor-post')
 
function crearPublicacion(nombre){
    const postUser = document.createElement('div')
    postUser.classList.add('posteo')
    const nombreUsuario = document.createElement('h4')
    nombreUsuario.textContent = nombre;
    
    postUser.appendChild(nombreUsuario)
    contenedorPublicaciones.appendChild(postUser)

    // creo el boton
    const botonEliminar = document.createElement('button')
    botonEliminar.textContent = 'Eliminar';
    botonEliminar.classList.add('btn-eliminar')

    // creo el evento eliminar
    botonEliminar.addEventListener('click', function(){
        postUser.remove();
    })

    postUser.appendChild(nombreUsuario);
    postUser.appendChild(botonEliminar);

    contenedorPublicaciones.appendChild(postUser);
}

 
botonPost.addEventListener('click', function(){
    event.preventDefault()

    const valorInputNombre = nombreInput.value;

    if(valorInputNombre === ''){
        alert('Debes completar los campos')
    } else {
        crearPublicacion(valorInputNombre);
        nombreInput.value = ''
 
    }
 
 
})