/*
 * --------------------------------------------------------------------------
 * NOMBRE DEL ARCHIVO: [ModalManager.js]
 * --------------------------------------------------------------------------
 * Descripción: 
 * Este archivo contiene la logica que muestra los datos en el modal que 
 * corresponda en la aplicacion.
 * * @author: jjurquia@unah.hn,francisco.penalva@unah.hn
 * @version: 0.1.6
 * @since: 2025-11-08
 * @date: 2025-11-15
 * --------------------------------------------------------------------------
 */

class ModalManager {

	constructor() {

		this.modalContaier = document.querySelector("#ModalBase");
		this.modalContentArea = this.modalContaier.querySelector(".modal-body");
		this.modalError = document.querySelector("#MessageModal");
		this.modalErrorArea = this.modalError.querySelector(".modal-body")
		this.isShowing = false;
		this.configuration = {
			keyboard: false,
			backdrop: "static"
		};

		this.myModal = new bootstrap.Modal(this.modalContaier, this.configuration);
		this.myModalError = new bootstrap.Modal(this.modalError, this.configuration);

		this.hiddenModal();
	}

	clearModal() {
		this.modalContentArea.innerHTML = "";
	}

	hide() {
		this.myModal.hide();
	}

	clearModalError() {
		this.modalErrorArea.innerHTML = "";
	}

	hiddenModal() {
		this.modalContaier.addEventListener("hidden.bs.modal", this.clearModal.bind(this));
		this.modalError.addEventListener("hidden.bs.modal", this.clearModalError.bind(this));
	}

	showModalError(validationErrors) {

		let listError = document.createElement("ul");
		let title = this.modalError.querySelector(".modal-title");
		title.innerHTML = "Errores en campos";

		for (let error of validationErrors) {
			let errorElement = document.createElement("li");
			errorElement.innerText = error;
			listError.appendChild(errorElement);
		}

		this.modalErrorArea.appendChild(listError);

		this.myModalError.show();
	}

	showFormCreation() {

		let campos = [
			{ id: "email", label: "Correo del registrador", placeholder: "example@site.com", type: "email" },
			{ id: "title", label: "Nombre de la canción", placeholder: "Título de la canción", type: "text" },
			{ id: "artist", label: "Nombre del artista", placeholder: "Nombre del artista/banda", type: "text" },
			{ id: "album", label: "Album de la canción", placeholder: "Nombre del álbum", type: "text" }
		];

		let generosMusicales = ["selected", "Alternative Rock", "Acoustic Blues", "African Blues", "Avant-Garde", "Ballet", "Baroque", "Blues Rock", "Blues Shouter", "British Blues", "Britpunk", "Canadian Blues", "Cantata", "Chamber Music", "Chant", "Chicago Blues", "Choral", "Classical Blues", "Classical Crossover", "College Rock", "Concerto", "Concerto Grosso", "Contemporary Classical", "Country Blues", "Crust Punk (thx Haug)", "Dark Blues", "Delta Blues", "Detroit Blues", "Doom Blues", "Early Music", "Electric Blues", "Emotional Hardcore (emo / emocore)", "Experimental Rock", "Expressionist", "Folk Blues", "Gospel Blues", "Goth / Gothic Rock", "Grunge", "Harmonica Blues", "Hard Rock", "Hardcore Punk", "High Classical", "Hill Country Blues", "Hokum Blues", "Impressionist", "Indie Rock", "Jazz Blues", "Jump Blues", "Lo-fi", "Louisiana Blues", "Mass Requiem", "Medieval", "Memphis Blues", "Minimalism", "Modern Blues", "Modern Classical", "Modern Composition", "New Orlean Blues", "New Wave", "NY Blues", "Opera", "Oratorio", "Orchestral", "Organum", "Piano Blues", "Piedmont Blues", "Progressive Rock", "Punk", "Punk Blues", "Ragtime Blues", "Renaissance", "Rhythm Blues", "Romantic (early period)", "Romantic (later period)", "Shoegaze", "Sonata", "Soul Blues", "St. Louis Blues", "Steampunk", "String Quartet", "Swamp Blues", "Symphonic", "Symphony", "Texas Blues", "Twelve-tone", "Wedding Music", "West Coast Blues", "Zydeco (also under 'World' genre)"];

		this.clearModal();

		let title = this.modalContaier.querySelector(".modal-title");
		title.innerHTML = "Agregar una cancion";

		let form = document.createElement("section");
		form.id = "formAddSong";
		form.classList.add("fs-4");

		// Crear campos del formulario con for loop
		for (let i = 0; i < campos.length; i++) {
			let campo = campos[i];
			let div = document.createElement("div");
			div.classList.add("mb-3");

			let label = document.createElement("label");
			label.setAttribute("for", campo.id);
			label.classList.add("form-label");
			label.append(campo.label);

			let input = document.createElement("input");
			input.type = campo.type;
			input.id = campo.id;
			input.name = campo.id;
			input.placeholder = campo.placeholder;
			input.classList.add("form-control");
			input.required = true;

			div.appendChild(label);
			div.appendChild(input);
			form.appendChild(div);
		}

		let divSelect = document.createElement("div");
		divSelect.classList.add("mb-3");

		let labelSelect = document.createElement("label");
		labelSelect.setAttribute("for", "genre");
		labelSelect.classList.add("form-label");
		labelSelect.append("Seleccione un género:");

		let select = document.createElement("select");
		select.id = "genre";
		select.name = "genre";
		select.classList.add("form-select");
		select.required = true;

		for (let i = 0; i < generosMusicales.length; i++) {
			let genero = generosMusicales[i];
			let option = document.createElement("option");
			if (genero === "selected") {
				option.setAttribute("selected", true);
				option.setAttribute("disabled", true);
				option.append("Seleccione un genero");
				option.value = "";
			} else {
				option.append(genero);
				option.value = genero;
			}
			select.appendChild(option);
		}

		labelSelect.appendChild(select);
		divSelect.appendChild(labelSelect);
		form.appendChild(divSelect);

		let campos2 = [
			{ id: "songUrl", label: "URL de la cancion", placeholder: "https://www.example.com", type: "url" },
			{ id: "releaseDate", label: "Fecha de Publicacion", placeholder: "YYYY-MM-DD", type: "date" },
			{ id: "description", label: "Descripcion de la cancion", placeholder: "La cancion tiene carac...", type: "text" },
			{ id: "videoUrl", label: "URL del video la cancion", placeholder: "youtube.com/....", type: "url" },
			{ id: "duration", label: "Duracion de la canción", placeholder: "200 (segs)", type: "number", min: "1", max: "3600" }
		];

		for (let i = 0; i < campos2.length; i++) {
			let campo = campos2[i];
			let div = document.createElement("div");
			div.classList.add("mb-3");

			let label = document.createElement("label");
			label.setAttribute("for", campo.id);
			label.classList.add("form-label");
			label.append(campo.label);

			let input = document.createElement("input");
			input.type = campo.type;
			input.id = campo.id;
			input.name = campo.id;
			input.placeholder = campo.placeholder;
			input.classList.add("form-control");

			if (campo.id === "duration") {
				input.min = campo.min;
				input.max = campo.max;
				input.required = true;
			}

			if (campo.id === "releaseDate") {
				input.required = true;
			}

			div.appendChild(label);
			div.appendChild(input);
			form.appendChild(div);
		}

		let buttonContainer = document.createElement("div");
		buttonContainer.classList.add("d-grid", "gap-2");

		let buttonSubmit = document.createElement("button");
		buttonSubmit.type = "button";
		buttonSubmit.append("Agregar Cancion");
		buttonSubmit.classList.add("btn-form", "btn-lg");
		buttonSubmit.id = "submitAddSong";

		buttonContainer.appendChild(buttonSubmit);
		form.appendChild(buttonContainer);

		this.modalContentArea.appendChild(form);

		this.myModal.show();
	}

	showFormSearch() {
		let title = this.modalContaier.querySelector(".modal-title");
		title.innerHTML = "Buscar";

		let form = document.createElement("section");
		form.classList.add("my-auto", "fs-4");
		form.id = "formSearch";

		let label = document.createElement("label");
		let input = document.createElement("input");
		input.type = "text";
		input.id = "inputSearch";
		input.placeholder = "Salsa, reguetton, disco, ...";
		input.classList.add("form-control", "mb-2");
		label.innerText = "Buscar por coincidencia";
		label.appendChild(input);
		form.appendChild(label);

		let buttonSearch = document.createElement("button");
		buttonSearch.append("Buscar");
		buttonSearch.id = "btnSearch";
		buttonSearch.classList.add("btn-form", "rounded");
		form.appendChild(buttonSearch);

		this.modalContentArea.appendChild(form);

		// Contenedor para resultados (inicialmente vacío)
		this.resultsContainer = document.createElement("div");
		this.resultsContainer.id = "searchResults";
		this.resultsContainer.classList.add("search-results", "mt-4", "d-none");
		this.modalContentArea.appendChild(this.resultsContainer);

		this.myModal.show();
	}

	viewDetils(song, appController) {
		this.showSongSearch(song, appController.reproductor);
	}

	// Método para mostrar los resultados de búsqueda (en ModalManager.js)
	showSearchResults(songs, appController) {
		let resultsContainer = this.modalContentArea.querySelector("#searchResults");
		resultsContainer.innerHTML = '';
		resultsContainer.classList.remove("d-none");

		// Verificar si hay un error en la respuesta
		if (songs.error || this.isErrorResponse(songs)) {
			this.showNoResultsMessage(resultsContainer, songs.message);
			return;
		}

		// Verificar si songs es un array vacío o no es un array
		if (!Array.isArray(songs) || songs.length === 0) {
			this.showNoResultsMessage(resultsContainer, "No se encontraron canciones que coincidan con tu búsqueda");
			return;
		}

		// Título de resultados
		let resultsTitle = document.createElement("h4");
		resultsTitle.classList.add("results-title", "mb-3");
		resultsTitle.innerText = `Resultados encontrados: ${songs.length}`;
		resultsContainer.appendChild(resultsTitle);

		// Contenedor de canciones
		let songsContainer = document.createElement("div");
		songsContainer.classList.add("songs-container");

		for (let index in songs) {
			let song = songs[index];

			let songCard = document.createElement("div");
			songCard.classList.add("song-card", "card", "mb-3");

			let cardBody = document.createElement("div");
			cardBody.classList.add("card-body");

			// Información principal de la canción
			let songHeader = document.createElement("div");
			songHeader.classList.add("song-header", "mb-2");

			let songTitle = document.createElement("h5");
			songTitle.classList.add("song-title");
			songTitle.innerText = song.title || "Sin título";

			let songArtist = document.createElement("div");
			songArtist.classList.add("song-artist", "text-secondary");
			songArtist.innerText = `Artista: ${song.artist || "Desconocido"}`;

			songHeader.appendChild(songTitle);
			songHeader.appendChild(songArtist);
			cardBody.appendChild(songHeader);

			// Detalles secundarios
			let songDetails = document.createElement("div");
			songDetails.classList.add("song-details", "row", "text-muted", "small");

			let albumCol = document.createElement("div");
			albumCol.classList.add("col-md-4");
			albumCol.innerText = `Álbum: ${song.album || "N/A"}`;

			let minutes = Math.floor(song.duration / 60);
			let seconds = song.duration % 60;
			let formattedTime = minutes + ":" + (seconds < 10 ? "0" + seconds : seconds);

			let durationCol = document.createElement("div");
			durationCol.classList.add("col-md-4");
			durationCol.innerText = `Duración: ${formattedTime || "N/A"}`;

			let genreCol = document.createElement("div");
			genreCol.classList.add("col-md-4");
			genreCol.innerText = `Género: ${song.genre || "N/A"}`;

			songDetails.appendChild(albumCol);
			songDetails.appendChild(durationCol);
			songDetails.appendChild(genreCol);
			cardBody.appendChild(songDetails);

			// Botón para ver detalles completos
			let viewButton = document.createElement("button");
			viewButton.classList.add("btn", "btn-details", "btn-sm", "mt-2");
			viewButton.innerText = "Ver detalles";
			viewButton.addEventListener("click", this.viewDetils.bind(this, song, appController));

			cardBody.appendChild(viewButton);
			songCard.appendChild(cardBody);
			songsContainer.appendChild(songCard);
		}

		resultsContainer.appendChild(songsContainer);
	}

	// Método auxiliar para verificar si es una respuesta de error
	isErrorResponse(response) {
		return (response && (response.status === 'error' || response.code >= 400));
	}

	// Método para mostrar mensaje de no resultados
	showNoResultsMessage(container, customMessage = null) {
		let noResults = document.createElement("div");
		noResults.classList.add("text-center", "py-4", "text-muted");

		let errorIcon = document.createElement("i");
		errorIcon.classList.add("bi", "bi-search", "display-4", "d-block", "mb-3");

		let errorTitle = document.createElement("h5");
		errorTitle.classList.add("mb-2");
		errorTitle.innerText = "No se encontraron resultados";

		let errorMessage = document.createElement("p");
		errorMessage.classList.add("mb-0", "small");
		errorMessage.innerText = customMessage || "No hay canciones que coincidan con tu búsqueda. Intenta con otros términos.";

		noResults.appendChild(errorIcon);
		noResults.appendChild(errorTitle);
		noResults.appendChild(errorMessage);
		container.appendChild(noResults);
	}

	showProgramDetails() {
		let title = this.modalContaier.querySelector(".modal-title");
		title.innerHTML = "Acerca del programa";

		let p = document.createElement("p");
		p.classList.add("fs-4");
		p.innerText = `
		Autores: Juan Urquia y Francisco Peñalva. Num. de Cuentas: 20241000637 - 20241000705. Docente: Ing. José Inetroza. Asignatura: IS-410 Programación Orientada a Objetos
		
		El diseño de Reproductor XHLM se fundamenta rigurosamente en el Paradigma de Programación Orientada a Objetos (POO). Hemos implementado un modelo donde cada unidad musical desde la pista de audio hasta sus metadatos asociados (título, artista, líricas y referencia al contenido audiovisual)—se concibe como una instancia de clase (objeto). Esto permite aplicar los principios de la POO, como el Encapsulamiento, el cual asegura la integridad y consistencia de los datos al restringir el acceso directo a los atributos internos del objeto canción y exponer únicamente una interfaz pública a través de sus métodos específicos.

		La Abstracción se utiliza para simplificar la interacción del usuario: el complejo manejo de streams de audio, la búsqueda indexada y la recuperación de información asociada se ocultan detrás de una interfaz unificada. Por ejemplo, la acción simple de "Agregar Canción" invoca una metodología que genera y gestiona eficientemente el objeto musical completo, integrando la funcionalidad de reproducción y la visualización descriptiva. Esta arquitectura no solo optimiza la modularidad y la reutilización del código, sino que también confiere al sistema una escalabilidad intrínseca, permitiendo que la biblioteca administre un dominio de información extenso (audio, video, texto) con una estabilidad de rendimiento superior.
		
		Además, la arquitectura del Reproductor XHLM incorpora un flujo de datos estructurado mediante el uso de archivos DAO (Data Access Object) y DTO (Data Transfer Object), los cuales permiten separar claramente la lógica de acceso a datos de la lógica de negocio. Los DAO administran de forma controlada la lectura y escritura sobre los archivos CSV, donde se almacena persistentemente la información de cada canción, mientras que los DTO funcionan como contenedores estandarizados que transportan datos entre capas sin exponer la estructura interna de los objetos principales. Esta división de responsabilidades favorece la mantenibilidad del proyecto y reduce el acoplamiento entre módulos.

		El sistema también integra un Servlet encargado de gestionar las peticiones del usuario, coordinando la comunicación entre la interfaz y el núcleo funcional del reproductor. Para mejorar la experiencia de persistencia en el navegador, se emplea localStorage, que almacena configuraciones, estados temporales y referencias relevantes sin necesidad de recargar o reinstanciar objetos desde cero. Esta combinación de almacenamiento local y persistencia estructurada en CSV proporciona un equilibrio entre eficiencia, simplicidad y confiabilidad, asegurando que los datos se mantengan disponibles incluso después de cerrar la sesión o reiniciar el entorno de ejecución.
		`;
		p.classList.add("p-4", "mx-auto");

		this.modalContentArea.appendChild(p);

		this.myModal.show();
	}

	playSong(reproductor, url) {
		reproductor.load(url);
		reproductor.play();
	}

	showSongDetails(song, reproductor) {
		let title = this.modalContaier.querySelector(".modal-title");
		this.modalContentArea.innerHTML = '';

		// Usar innerText para el título
		title.innerText = song.dataset.title;

		// Contenedor principal
		let contentContainer = document.createElement("div");
		contentContainer.classList.add("song-details-container");

		// Botón de reproducción centrado
		let buttonContainer = document.createElement("div");
		buttonContainer.classList.add("text-center", "mb-4");

		let buttonPlay = document.createElement("button");
		buttonPlay.innerText = "Reproducir";
		buttonPlay.classList.add("btn-play", "btn", "btn-success", "btn-lg", "px-4");

		buttonContainer.appendChild(buttonPlay);
		contentContainer.appendChild(buttonContainer);

		// Contenedor de detalles
		let detailsContainer = document.createElement("div");
		detailsContainer.classList.add("song-details","p-4", "rounded");

		// Array de detalles
		const details = [
			{ label: "Artista", value: song.dataset.author },
			{ label: "Álbum", value: song.dataset.album },
			{ label: "Duración", value: song.dataset.duration },
			{ label: "Género", value: song.dataset.genre },
			{ label: "Descripción", value: song.dataset.description }
		];

		// Usar for...in en lugar de forEach
		for (let index in details) {
			let detail = details[index];

			let detailRow = document.createElement("div");
			detailRow.classList.add("detail-row", "mb-3", "d-flex", "align-items-start");

			let textContainer = document.createElement("div");
			textContainer.classList.add("flex-grow-1");

			let label = document.createElement("strong");
			label.classList.add("d-block", "text-secondary", "small");
			label.innerText = detail.label + ":";

			let value = document.createElement("span");
			value.classList.add("d-block");
			value.innerText = detail.value || "No disponible";

			textContainer.appendChild(label);
			textContainer.appendChild(value);
			detailRow.appendChild(textContainer);
			detailsContainer.appendChild(detailRow);
		}
		contentContainer.appendChild(detailsContainer);
		this.modalContentArea.appendChild(contentContainer);

		// Event listener para el botón de reproducción
		buttonPlay.addEventListener("click", this.playSong.bind(this, reproductor, song.dataset.url));

		this.myModal.show();
	}

	showSongSearch(song, reproductor) {
		let title = this.modalContaier.querySelector(".modal-title");
		this.modalContentArea.innerHTML = '';

		// Usar innerText para el título
		title.innerText = song.title;

		// Contenedor principal
		let contentContainer = document.createElement("div");
		contentContainer.classList.add("song-details-container");

		// Botón de reproducción centrado
		let buttonContainer = document.createElement("div");
		buttonContainer.classList.add("text-center", "mb-4");

		let buttonPlay = document.createElement("button");
		buttonPlay.innerText = "Reproducir";
		buttonPlay.classList.add("btn-play", "btn", "btn-success", "btn-lg", "px-4");

		buttonContainer.appendChild(buttonPlay);
		contentContainer.appendChild(buttonContainer);

		// Contenedor de detalles
		let detailsContainer = document.createElement("div");
		detailsContainer.classList.add("song-details", "p-4", "rounded");

		// Array de detalles
		const details = [
			{ label: "Artista", value: song.artist },
			{ label: "Álbum", value: song.album },
			{ label: "Duración", value: song.duration },
			{ label: "Género", value: song.genre },
			{ label: "Descripción", value: song.description }
		];

		// Usar for...in en lugar de forEach
		for (let index in details) {
			let detail = details[index];

			let detailRow = document.createElement("div");
			detailRow.classList.add("detail-row", "mb-3", "d-flex", "align-items-start");

			let textContainer = document.createElement("div");
			textContainer.classList.add("flex-grow-1");

			let label = document.createElement("strong");
			label.classList.add("d-block", "text-secondary", "small");
			label.innerText = detail.label + ":";

			let value = document.createElement("span");
			value.classList.add("d-block");
			value.innerText = detail.value || "No disponible";

			textContainer.appendChild(label);
			textContainer.appendChild(value);
			detailRow.appendChild(textContainer);
			detailsContainer.appendChild(detailRow);
		}

		contentContainer.appendChild(detailsContainer);
		this.modalContentArea.appendChild(contentContainer);

		// Event listener para el botón de reproducción
		buttonPlay.addEventListener("click", this.playSong.bind(this, reproductor, song.songUrl));

		this.myModal.show();
	}

	showDates(songs) {
		let genres = {};
		let totalSongs = songs.length;

		for (let i = 0; i < songs.length; i++) {
			let genre = songs[i].genre;
			if (genre) {
				genres[genre] = (genres[genre] || 0) + 1;
			}
		}

		// Limpiar contenido anterior
		this.modalContentArea.innerHTML = '';

		let container = document.createElement("div");
		container.className = "genre-bar-container";

		let label = document.createElement("span");
		label.className = "genre-label";
		label.innerText = "Total de canciones en el Sistema";

		let count = document.createElement("span");
		count.className = "genre-count";
		count.innerText = totalSongs;

		container.appendChild(label);
		container.appendChild(count);

		this.modalContentArea.appendChild(container);

		// Crear barras para cada género
		for (let genre in genres) {
			let percentage = (genres[genre] / totalSongs) * 100;

			let container = document.createElement("div");
			container.className = "genre-bar-container";

			let label = document.createElement("span");
			label.className = "genre-label";
			label.innerText = genre;

			let barContainer = document.createElement("div");
			barContainer.className = "bar-container";

			let bar = document.createElement("div");
			bar.className = "genre-bar";
			bar.style.width = percentage + "%";

			let count = document.createElement("span");
			count.className = "genre-count";
			count.innerText = genres[genre];

			barContainer.appendChild(bar);
			container.appendChild(label);
			container.appendChild(barContainer);
			container.appendChild(count);

			this.modalContentArea.appendChild(container);
		}

		let title = this.modalContaier.querySelector(".modal-title");
		title.innerHTML = "Estadisticas de las canciones";

		this.myModal.show();
	}

}