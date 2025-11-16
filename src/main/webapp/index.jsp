<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html data-bs-theme="light">
<head>
<meta charset="UTF-8">
<meta name="author" content="jjurquia@unah.hn,francisco.penalva@unah.hn" />
<meta name="version" content="0.1.3" />
<meta name="date" content="2025/11/12" />
<meta name="since" content="2025/11/07" />
<meta name="" content="" />
<meta name="viewport"
	content="width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css">
<link rel="stylesheet" href="assets/css/bootstrap.min.css" media="all" />
<link rel="stylesheet" href="assets/css/style.css" media="all" />
<title>Proyecto - Grupo #8</title>

</head>
<body>

	<main class="reproductor-area container px-md-5 py-4 mx-auto">

		<section id="reproductor" class="row p-2 pb-4 hide">
			<audio controls></audio>
		</section>

		<header class="row justify-content-center text-center mb-4">
			<div class="col-12 col-lg-10">
				<h1 class="display-3 fw-bold mb-3">Reproductor XHLM</h1>

				<p class="lead text-muted">Bienvenido a Reproductor XHLM el
					reproductor que te ayuda a administrar tus canciones en un solo
					lugar, con un solo click puedes ingresar todos los datos que deseas
					de tu cancion preferida para tenerlo en una sola biblioteca que te
					permite escuchar, buscar, y visualizar cada descripcion de tus
					canciones antes de empezar a escucharlas sin necesidad de usar mas
					plataformas. Accede desde su video musical, liricas hasta darle
					play a un sin fin de canciones.</p>
			</div>
		</header>

		<div class="row justify-content-center text-center mb-4"
			id="buttonHeader">
			<div class="col-12 col-lg-8">
				<div class="row g-2 justify-content-center">
					<div class="col-6 col-sm-3">
						<button id="addButton" class="btn btn-header w-100">Agregar</button>
					</div>
					<div class="col-6 col-sm-3">
						<button id="searchButton" class="btn btn-header w-100">Buscar</button>
					</div>
					<div class="col-6 col-sm-3">
						<button id="datesButton" class="btn btn-header w-100">Datos</button>
					</div>
					<div class="col-6 col-sm-3">
						<button id="detailsButton" class="btn btn-header w-100">Acerca
							de</button>
					</div>
				</div>
			</div>
		</div>

		<section id="songs" class="row"></section>

		<!-- Modal Principal -->
		<div class="modal fade" id="ModalBase" tabindex="-1"
			aria-labelledby="exampleModalLabel" aria-hidden="false">
			<div class="modal-dialog modal-xl modal-bottom">
				<div class="modal-content">
					<div class="modal-header">
						<h1 class="modal-title fs-2" id="exampleModalLabel">Modal
							title</h1>
						<button type="button" class="btn-close" data-bs-dismiss="modal"
							aria-label="Close"></button>
					</div>
					<div class="modal-body"></div>
				</div>
			</div>
		</div>

		<!-- Modal para Mensajes de Éxito/Error -->
		<div class="modal fade" id="MessageModal" tabindex="-1"
			aria-labelledby="exampleModalLabel" aria-hidden="true">
			<div class="modal-dialog">
				<div class="modal-content">
					<div class="modal-header">
						<h1 class="modal-title fs-5" id="exampleModalLabel">Modal
							title</h1>
						<button type="button" class="btn-close" data-bs-dismiss="modal"
							aria-label="Close"></button>
					</div>
					<div class="modal-body"></div>
				</div>
			</div>
		</div>

	</main>

	<button id="themeButton" class="dark-mode">
		<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
			fill="currentColor" class="bi bi-moon-stars-fill" viewBox="0 0 16 16">
  			<path
				d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278" />
  			<path
				d="M10.794 3.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387a1.73 1.73 0 0 0-1.097 1.097l-.387 1.162a.217.217 0 0 1-.412 0l-.387-1.162A1.73 1.73 0 0 0 9.31 6.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387a1.73 1.73 0 0 0 1.097-1.097zM13.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732l-.774-.258a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z" />
		</svg>
	</button>

	<script src="assets/js/bootstrap.bundle.min.js"></script>
	<script src="assets/js/ModalManager.js"></script>
	<script src="assets/js/SongManager.js"></script>
	<script src="assets/js/RequestManager.js"></script>
	<script src="assets/js/Validator.js"></script>
	<script src="assets/js/Reproductor.js"></script>
	<script src="assets/js/AppController.js"></script>
</body>
</html>