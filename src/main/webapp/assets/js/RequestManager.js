/*
 * --------------------------------------------------------------------------
 * NOMBRE DEL ARCHIVO: [RequestManager.js]
 * --------------------------------------------------------------------------
 * Descripción: 
 * Este archivo contiene toda la logica necesaria para controlar y enviar
 * peticiones asincronas a nuestro servidor
 * * @author: jjurquia@unah.hn,francisco.penalva@unah.hn
 * @version: 0.1.1
 * @since: 2025-11-13
 * @date: 2025-11-13
 * --------------------------------------------------------------------------
 */

let Configuration = {
	"SERVER_PATH": "http://localhost:8080/Proyecto/api/manage-song"
}

class RequestManager {

	constructor() {
		this.songs = [];
		this.validator = new Validator();
	}

	processResponseGetAllSongs(appController) {
		if (this.status === 200) {
			let response = JSON.parse(this.responseText);
			appController.songs = response;
			appController.showSongs(response);
		} else {
			console.error("Error al obtener todas las canciones. Código:", this.status);
			appController.processSongsResponse([]);
		}
	}

	processResponseSearchSongs(appController, modalManager) {
		try {
			if (this.status === 200) {
				let response = JSON.parse(this.responseText);
				modalManager.showSearchResults(response, appController);
			} else if (this.status === 404 || this.status === 500) {
				// Manejar errores del servidor (404, 500, etc.)
				let errorResponse;
				try {
					errorResponse = JSON.parse(this.responseText);
				} catch (e) {
					errorResponse = { error: "Error interno del servidor" };
				}
				
				// Mostrar mensaje de "no hay resultados" para errores 404/500
				modalManager.showSearchResults({ error: true, message: "No se encontraron canciones que coincidan con tu búsqueda" }, appController);
			} else {
				// Otros códigos de error
				console.error("Error en búsqueda. Código:", this.status);
				modalManager.showSearchResults({ error: true, message: "Error al realizar la búsqueda" }, appController);
			}
		} catch (error) {
			console.error("Error procesando respuesta de búsqueda:", error);
			modalManager.showSearchResults({ error: true, message: "Error al procesar la búsqueda" }, appController);
		}
	}

	processResponseAddSong(appController, request, modalManager) {
		if (this.status === 201) {
			let response = this.responseText;
			console.log("Canción agregada:", response);
			// Actualizar la lista después de agregar
			request.getAllSongs(appController);
			modalManager.hide();
		} else {
			let response = this.responseText;
			console.log("Error al agregar canción:", response);
			// Aquí podrías mostrar un mensaje de error al usuario
		}
	}

	getAllSongs(appController) {
		let xhr = new XMLHttpRequest();
		xhr.open("GET", Configuration.SERVER_PATH);
		xhr.addEventListener("load", this.processResponseGetAllSongs.bind(xhr, appController));
		xhr.addEventListener("error", function() {
			console.error("Error de conexión al obtener canciones");
			appController.processSongsResponse([]);
		});
		xhr.send(null);
	}

	searchSong(modalManager, appController, addSongEvent) {
		let body = modalManager.modalContentArea;
		let input = body.querySelector("input");
		let searchTerm = input.value.trim();

		if (!searchTerm) {
			// Si el término de búsqueda está vacío, mostrar mensaje
			modalManager.showSearchResults({ error: true, message: "Por favor, ingresa un término de búsqueda" }, appController);
			return;
		}

		let xhr = new XMLHttpRequest();
		xhr.open("GET", `${Configuration.SERVER_PATH}?search=${encodeURIComponent(searchTerm)}`);
		xhr.addEventListener("load", this.processResponseSearchSongs.bind(xhr, appController, modalManager));
		xhr.addEventListener("error", function() {
			console.error("Error de conexión en búsqueda");
			modalManager.showSearchResults({ error: true, message: "Error de conexión al servidor" }, appController);
		});
		xhr.addEventListener("timeout", function() {
			console.error("Timeout en búsqueda");
			modalManager.showSearchResults({ error: true, message: "Tiempo de espera agotado" }, appController);
		});
		xhr.timeout = 10000; // 10 segundos timeout
		xhr.send(null);
	}

	createArgs(inputs) {
		let params = [];
		for (let input of inputs) {
			// Usar encodeURIComponent para valores especiales
			params.push(`${input.name}=${encodeURIComponent(input.value)}`);
		}
		return params.join("&");
	}

	addSong(modalManager, appController, addSongEvent) {
		let body = modalManager.modalContentArea;
		let inputs = body.querySelectorAll("input, select");
		const validationErrors = this.validator.validatorForm(inputs);

		console.log("\n--- RESULTADO DE VALIDACIÓN CON ARREGLOS ---");
		console.log(validationErrors);

		if (validationErrors.length <= 0) {
			let params = `${this.createArgs(inputs)}`;

			let xhr = new XMLHttpRequest();
			xhr.open("POST", Configuration.SERVER_PATH);
			xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
			xhr.addEventListener("load", this.processResponseAddSong.bind(xhr, appController, this, modalManager));
			xhr.addEventListener("error", function() {
				console.error("Error de conexión al agregar canción");
				// Aquí podrías mostrar un mensaje de error al usuario
			});
			xhr.send(params);
		} else {
			modalManager.showModalError(validationErrors)
		}
	}

}