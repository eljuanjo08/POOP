/*
 * --------------------------------------------------------------------------
 * NOMBRE DEL ARCHIVO: [main.js]
 * --------------------------------------------------------------------------
 * Descripción: 
 * Este archivo contiene la respuesta de la peticion para poder manejar los
 * datos de las canciones y mostrarlas, implementando una distribución 
 * forzada en 3 columnas (Patrón: 3, 2, 0).
 * * @author: jjurquia@unah.hn,francisco.penalva@unah.hn
 * @version: 0.1.5
 * @since: 2025-11-08
 * @date: 2025-11-012
 * --------------------------------------------------------------------------
 */

class SongManager {

	constructor() {
		this.songPointers = [];
	}

	createCardContent(song) {
		let div = document.createElement("div");
		div.classList.add("song-card", "border", "rounded", "p-2", "d-flex", "justify-content-between", "align-items-center");
		
		let minutes = Math.floor(song.duration / 60);
		let seconds = song.duration % 60;
		let formattedTime = minutes + ":" + (seconds < 10 ? "0" + seconds : seconds);
		
		div.dataset.id = song.id;
		div.dataset.title = song.title;
		div.dataset.author = song.artist;
		div.dataset.album = song.album;
		div.dataset.duration = formattedTime;
		div.dataset.description = song.description;
		div.dataset.url = song.songUrl;
		div.dataset.genre = song.genre;
		div.dataset.email = song.emal;

		let title = document.createElement("p");
		title.classList.add("mb-0", "fw-bold", "d-flex", "align-items-center");
		title.innerHTML = `#${div.dataset.id} 🎵 ${div.dataset.title}`;

		let author = document.createElement("small");
		author.classList.add("text-muted");
		author.innerText = `Autor: ${div.dataset.author}`;

		let contentDiv = document.createElement("div");
		contentDiv.classList.add("col");

		let duration = document.createElement("span");
		duration.classList.add("text-end", "text-muted", "ms-auto", "small");
		duration.innerText = div.dataset.duration;

		contentDiv.appendChild(title);
		contentDiv.appendChild(author);

		div.appendChild(contentDiv);
		div.appendChild(duration);

		return div;
	}

	createAllSongs(songs) {
		let containerRow = document.querySelector("#songs");

		if (!containerRow || !containerRow.classList.contains("row")) return;

		containerRow.id = "song-columns-wrapper";
		containerRow.innerHTML = '';
		this.songPointers = [];

		let colCont = 3;
		let itemsPerCol = 3;
		let maxItemsToShow = 9;

		let actualItemsToShow = Math.min(songs.length, maxItemsToShow);

		let songsPerFinalColumn = Math.ceil(actualItemsToShow / colCont);

		let columnPointers = [];
		for (let i = 0; i < colCont; i++) {
			let colDiv = document.createElement("div");
			colDiv.classList.add("col-md-4", "col-sm-6", "col-12");
			columnPointers.push(containerRow.appendChild(colDiv));
		}

		let currentSongIndex = songs.length - 1;
		let itemsProcessed = 0;

		for (let colIndex = 0; colIndex < colCont; colIndex++) {

			for (let i = 0; i < songsPerFinalColumn; i++) {

				if (currentSongIndex < 0 || itemsProcessed >= maxItemsToShow) {
					break;
				}

				let song = songs[currentSongIndex];

				let songCard = this.createCardContent(song);

				let wrapper = document.createElement("div");
				wrapper.classList.add("mb-3");
				wrapper.appendChild(songCard);

				columnPointers[colIndex].appendChild(wrapper);
				this.songPointers.push(songCard);

				currentSongIndex--;
				itemsProcessed++;
			}
		}
	}
}