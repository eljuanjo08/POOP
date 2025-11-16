class Validator {

	constructor() {
		this.rules = {
			// Expresión para formato de correo electrónico estándar
			email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

			// Texto general (permitir letras, números y espacios, mínimo 3 caracteres)
			title: /^[A-Za-z0-9\s]{3,}$/,
			artist: /^[A-Za-z\s]{3,}$/,
			album: /^[A-Za-z0-9\s]{3,}$/,
			description: /^.{10,}$/, // Mínimo 10 caracteres

			// URL de una canción o video (patrón URL simple)
			songUrl: /^(http|https):\/\/[^\s$.?#].[^\s]*$/,
			videoUrl: /^(http|https):\/\/[^\s$.?#].[^\s]*$/,

			// Fecha de lanzamiento (Formato YYYY-MM-DD o similar)
			releaseDate: /^\d{4}-\d{2}-\d{2}$/,

			// Duración (formato de minutos:segundos, ej. 03:45)
			duration: /^\d{1,}$/
		};

		this.errorMessages = {
			email: "Formato de correo electrónico inválido.",
			title: "El título debe tener al menos 3 caracteres alfanuméricos.",
			artist: "El artista debe tener al menos 3 caracteres alfabéticos.",
			album: "El álbum debe tener al menos 3 caracteres alfanuméricos.",
			songUrl: "Debe ser una URL válida (http/https).",
			releaseDate: "Formato de fecha inválido (YYYY-MM-DD).",
			description: "La descripción debe tener al menos 10 caracteres.",
			videoUrl: "Debe ser una URL válida (http/https).",
			duration: "Debe ingresar los segundos (numero entero).",
			required: "Este campo es obligatorio."
		};
	}

	validatorForm(inputs) {
		let errors = [];

		for (let input of inputs) {
			let { name, value } = input;

			let rule = this.rules[name];

			if (rule && !value.trim().match(rule)) {
				errors.push(this.errorMessages[name]);
			}
		}

		return errors;
	}
}