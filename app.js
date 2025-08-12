
// Lista de participantes
let amigos = [];

// Agrega un amigo a la lista y actualiza la UI
window.agregarAmigo = function() {
	const input = document.getElementById('amigo');
	const nombre = input.value.trim();
	if (nombre && !amigos.includes(nombre)) {
		amigos.push(nombre);
		input.value = '';
		mostrarAmigos();
	}
}

// Muestra la lista de amigos en pantalla
function mostrarAmigos() {
	const lista = document.getElementById('listaAmigos');
	lista.innerHTML = '';
	amigos.forEach(amigo => {
		const li = document.createElement('li');
		li.textContent = amigo;
		lista.appendChild(li);
	});
}

// Realiza el sorteo y muestra los resultados
window.sortearAmigo = function() {
	if (amigos.length < 2) {
		alert('Agrega al menos dos participantes.');
		return;
	}
	const asignaciones = asignarAmigos(amigos);
	mostrarResultados(asignaciones);
}

// Algoritmo para asignar amigos secretos sin repetirse ni asignarse a sí mismo
function asignarAmigos(lista) {
	let asignados = [...lista];
	let resultado = {};
	let intentos = 0;
	let maxIntentos = 100;
	while (intentos < maxIntentos) {
		asignados = shuffle([...lista]);
		let valido = true;
		for (let i = 0; i < lista.length; i++) {
			if (lista[i] === asignados[i]) {
				valido = false;
				break;
			}
		}
		if (valido) {
			for (let i = 0; i < lista.length; i++) {
				resultado[lista[i]] = asignados[i];
			}
			return resultado;
		}
		intentos++;
	}
	alert('No se pudo realizar un sorteo válido. Intenta de nuevo.');
	return {};
}

// Mezcla aleatoriamente un array (Fisher-Yates)
function shuffle(array) {
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[array[i], array[j]] = [array[j], array[i]];
	}
	return array;
}

// Muestra los resultados del sorteo
function mostrarResultados(asignaciones) {
	const resultado = document.getElementById('resultado');
	resultado.innerHTML = '';
	if (Object.keys(asignaciones).length === 0) return;
	for (const [amigo, asignado] of Object.entries(asignaciones)) {
		const li = document.createElement('li');
		li.textContent = `${amigo} → ${asignado}`;
		resultado.appendChild(li);
	}
}
