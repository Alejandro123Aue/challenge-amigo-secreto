
// Lista de participantes
let amigos = [];

// Agregar un amigo a la lista y actualiza la lista en pantalla
window.agregarAmigo = function() {
	const input = document.getElementById('amigo');
	const nombre = input.value.trim();
	if (!nombre) {
		alert('Por favor, ingresa un nombre.');
		return;
	}
	if (!amigos.includes(nombre)) {
		amigos.push(nombre);
		input.value = '';
		mostrarAmigos();
	}
}

// Mostrar la lista de amigos en pantalla
function mostrarAmigos() {
	const lista = document.getElementById('listaAmigos');
	lista.innerHTML = '';
	amigos.forEach(amigo => {
		const li = document.createElement('li');
		li.textContent = amigo;
		lista.appendChild(li);
	});
}

// Realizar el sorteo y mostrar un solo amigo secreto aleatorio
window.sortearAmigo = function() {
	if (amigos.length < 2) {
		alert('Agrega al menos dos participantes.');
		return;
	}
	const amigoSecreto = seleccionarAmigoSecreto(amigos);
	mostrarAmigoSecreto(amigoSecreto);
}


// Selecciona un amigo secreto aleatorio de la lista
function seleccionarAmigoSecreto(lista) {
	const indice = Math.floor(Math.random() * lista.length);
	return lista[indice];
}


// Mostrar el amigo secreto sorteado
function mostrarAmigoSecreto(nombre) {
	const resultado = document.getElementById('resultado');
	resultado.innerHTML = '';
	if (!nombre) return;
	const li = document.createElement('li');
	li.textContent = `El amigo secreto es: ${nombre}`;
	resultado.appendChild(li);
}




