/*
 * --------------------------------------------------------------------------
 * NOMBRE DEL ARCHIVO: [AppController.js]
 * --------------------------------------------------------------------------
 * Descripción: 
 * Este archivo contiene los llamados a la clase que contiene toda la logica
 * de la aplicacion.
 * * @author: jose.inestroza@unah.edu.hn,jjurquia@unah.hn,francisco.penalva@unah.hn
 * @version: 0.1.8
 * @since: 2025-11-08
 * @date: 2025-11-13
 * --------------------------------------------------------------------------
 */

class AppController {

	constructor() {
		// NO ES JSON, Objetos literales
		this.Configuration = {
			LIGHT_THEME: "light",
			DARK_THEME: "dark",

			THEME: {
				LIGHT: "light",
				DARK: "dark",
				NAME: "local-storage-theme-key"
			},
			SONGS_STORAGE_KEY: "songs-data"
		};

		this.requestManager = new RequestManager();
		this.modalManager = new ModalManager();
		this.songManager = new SongManager();
		this.reproductor = new Reproductor();


		this.loadTheme(document.querySelector("html"));

		this.loadAllSongs();
	}


	/**
	 * Obtiene todas las canciones. Solo llama a la petición.
	 */
	loadAllSongs() {
		this.requestManager.getAllSongs(this);
	}

	manageSubmitForm(submitFormEvent) {
		this.modalManager.showFormCreation();
		let btnSubmit = document.querySelector("#submitAddSong");
		btnSubmit.addEventListener("click", this.requestManager.addSong.bind(this.requestManager, this.modalManager, this));
	}

	initSearch() {
		this.modalManager.showFormSearch();
		let btnSearch = document.querySelector("#btnSearch");
		btnSearch.addEventListener("click", this.requestManager.searchSong.bind(this.requestManager, this.modalManager, this))
	}

	showDetails() {
		this.modalManager.showProgramDetails();
	}

	/**
	 * Muestra todas las canciones utilizando el SongManager.
	 */
	showSongs() {
		this.songManager.createAllSongs(this.songs);
	}

	updateGUI(updateEvent) {
		let songSelect = this.parentElementRecursive(updateEvent.target, ".song-card");
		if (songSelect) {
			this.modalManager.showSongDetails(songSelect, this.reproductor);
		}
	}

	showDates() {
		this.modalManager.showDates(this.songs);
	}

	parentElementRecursive(element, selector) {
		if (!element || element.parentElement === null) {
			return null;
		}
		if (element.matches(selector)) {
			return element;
		}
		return this.parentElementRecursive(element.parentElement, selector);
	}

	// Métodos de Tema
	getCurrentTheme(html) {
		let theme = html.dataset.bsTheme;
		return theme;
	}

	loadTheme(html) {
		let savedTheme = window.localStorage.getItem(this.Configuration.THEME.NAME);
		html.dataset.bsTheme = savedTheme ? savedTheme : this.Configuration.THEME.LIGHT;
	}

	saveTheme(html) {
		let theme = this.getCurrentTheme(html);
		window.localStorage.setItem(this.Configuration.THEME.NAME, theme);
	}

	changeTheme(clickEvent) {
		let html = document.querySelector("html");
		let theme = this.getCurrentTheme(html);

		if (theme === this.Configuration.THEME.LIGHT) {
			html.dataset.bsTheme = this.Configuration.THEME.DARK;
		} else {
			html.dataset.bsTheme = this.Configuration.THEME.LIGHT;
		}

		this.saveTheme(html);
	}

}

let addButton = document.querySelector("#addButton");
let searchButton = document.querySelector("#searchButton");
let datesButton = document.querySelector("#datesButton");
let detailsButton = document.querySelector("#detailsButton");
let songsContainer = document.querySelector("#songs");
let themeButton = document.querySelector("#themeButton");
let appController = new AppController();

addButton.addEventListener("click", appController.manageSubmitForm.bind(appController));
searchButton.addEventListener("click", appController.initSearch.bind(appController));
datesButton.addEventListener("click", appController.showDates.bind(appController));
detailsButton.addEventListener("click", appController.showDetails.bind(appController));
songsContainer.addEventListener("click", appController.updateGUI.bind(appController));
themeButton.addEventListener("click", appController.changeTheme.bind(appController));