/*
 * --------------------------------------------------------------------------
 * NOMBRE DEL ARCHIVO: [Reproductor.js]
 * --------------------------------------------------------------------------
 * Descripción: 
 * Este archivo contiene la logica que muestra los datos en el modal que 
 * corresponda en la aplicacion.
 * * @author: jjurquia@unah.hn,francisco.penalva@unah.hn
 * @version: 0.1.2
 * @since: 2025-11-12
 * @date: 2025-11-12
 * --------------------------------------------------------------------------
 */


class Reproductor {

	constructor() {
		this.showing = false;
		this.isPlaying = false;
		this.time = 0;
		this.currentUrl = "";
		this.Container = document.querySelector("#reproductor");
		this.reproductor = this.Container ? this.Container.querySelector("audio") : null;

		this.loadStates();
		this.setupEventListeners();
	}

	hide() {
		if (this.showing) {
			this.Container.classList.add("hide");
			this.showing = false;
		}
	}

	show() {
		if (!this.showing) {
			this.Container.classList.remove("hide");
			this.showing = true;
		}
	}

	saveTime() {
		if (this.reproductor) {
			this.time = this.reproductor.currentTime;
			window.localStorage.setItem("reproductorTime", this.time.toString());
		}
	}

	setState() {
		window.localStorage.setItem("reproductorIsPlaying", this.isPlaying.toString());
	}

	loadStates() {
	    this.isPlaying = window.localStorage.getItem("reproductorIsPlaying") === "true";
	    this.time = parseFloat(window.localStorage.getItem("reproductorTime"));
	    this.url = window.localStorage.getItem("reproductorURL");

	    if (this.isPlaying === false) {
	        this.hide();
	        // Reiniciar el tiempo cuando no está reproduciendo
	        window.localStorage.setItem("reproductorTime", "0");
	        this.time = 0;
	    } else if (this.isPlaying && this.reproductor && this.url) {
	        this.show();
	        this.reproductor.src = this.url;
	        this.reproductor.currentTime = this.time;
	    }
	}
	setupEventListeners() {
		if (this.reproductor) {
			this.reproductor.addEventListener('timeupdate', this.timeUpdate.bind(this));
			this.reproductor.addEventListener('pause', this.pauseHandler.bind(this));
			this.reproductor.addEventListener('play', this.playHandler.bind(this));
			this.reproductor.addEventListener('ended', this.endedHandler.bind(this));
		}
	}

	timeUpdate() {
		if (this.isPlaying) {
			this.saveTime();
		}
	}

	pauseHandler() {
		this.setState();
		this.saveTime();
	}

	playHandler() {
		this.isPlaying = true;
		this.setState();
	}

	endedHandler() {
		this.isPlaying = false;
		this.setState();
		this.saveTime();
		this.hide();
	}

	play() {
		if (this.reproductor) {
			this.isPlaying = true;
			this.setState();
			this.show();
			this.reproductor.play();
		}
	}

	load(url) {
		this.currentUrl = url;
		if (this.reproductor) {
			this.reproductor.src = url;
			window.localStorage.setItem("reproductorURL", url);
			window.localStorage.setItem("reproductorTime", "0");
			console.log(this.currentUrl);
		}
	}
}