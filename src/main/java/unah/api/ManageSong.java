/*
 *	=========================================================================
 *	Nombre del Archivo		Documento [ManageSong.java]
 *	Descripcion				Clase encargada de manejar las peticiones GET y
 *	POST que se realizan dentro del sistema
 *	@author jjurquia@unah.hn
 *	@version 0.1.1
 *	@date 2025/11/13
 *	@since 2025/11/12
 * 	==========================================================================
 * 
 * */

package unah.api;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import unah.poo.*;
import unah.poo.validations.*;
import unah.poo.exceptions.*;

import java.io.IOException;
import java.util.List;

@WebServlet("/api/manage-song")
public class ManageSong extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private SongDAO songDAO;
    private SongDTO SongDTO;
       
       
    /**
     * @see HttpServlet#HttpServlet()
     */
    public ManageSong() {
        super();
    }
    
    @Override
    public void init() throws ServletException {
        super.init();
        try {
            songDAO = new SongDAO();
            SongDTO = new SongDTO();
            songDAO.setup();
        } catch (Exception e) {
            throw new ServletException("Error inicializando SongDAO: " + e.getMessage(), e);
        }
    }

    /**
     * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
     */
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        try {
            String searchParam = request.getParameter("search");
            List<Song> songs;
            
            if (searchParam != null && !searchParam.trim().isEmpty()) {
                // Búsqueda con parámetro
                songs = searchSongs(searchParam.trim());
            } else {
                // Todas las canciones
                songs = getAllSongs();
            }
            
            String jsonResponse = SongDTO.toJson(songs);
            response.getWriter().write(jsonResponse);
            
        } catch (SongNotFoundException e) {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
            response.getWriter().write("{\"error\": \"" + e.getMessage() + "\"}");
        } catch (DatabaseException e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            response.getWriter().write("{\"error\": \"Error de base de datos: " + e.getMessage() + "\"}");
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            response.getWriter().write("{\"error\": \"Error inesperado: " + e.getMessage() + "\"}");
        }
    }

    /**
     * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
     */
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        try {
            Song newSong = validateAndCreateSong(request);
            addSongToDatabase(newSong);
            
            response.setStatus(HttpServletResponse.SC_CREATED);
            response.getWriter().write(String.format(
                "{\"message\": \"Canción creada exitosamente\", \"id\": %d, \"title\": \"%s\"}",
                newSong.getId(), newSong.getTitle()
            ));
            
        } catch (ValidationException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write("{\"error\": \"Error de validación: " + e.getMessage() + "\"}");
        } catch (DatabaseException e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            response.getWriter().write("{\"error\": \"Error de base de datos: " + e.getMessage() + "\"}");
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            response.getWriter().write("{\"error\": \"Error inesperado: " + e.getMessage() + "\"}");
        }
    }
    
    private List<Song> getAllSongs() throws DatabaseException, SongNotFoundException {
        try {
            List<Song> songs = songDAO.getAllSongs();
            if (songs.isEmpty()) {
                throw new SongNotFoundException("No se encontraron canciones en la base de datos");
            }
            return songs;
        } catch (Exception e) {
            throw new DatabaseException("Error al obtener canciones: " + e.getMessage());
        }
    }
    
    private List<Song> searchSongs(String searchText) throws DatabaseException, SongNotFoundException {
        try {
            List<Song> songs = songDAO.searchSongs(searchText);
            if (songs.isEmpty()) {
                throw new SongNotFoundException("No se encontraron canciones que coincidan con: " + searchText);
            }
            return songs;
        } catch (Exception e) {
            throw new DatabaseException("Error al buscar canciones: " + e.getMessage());
        }
    }
    
    private Song validateAndCreateSong(HttpServletRequest request) throws ValidationException {
        // Leer parámetros del formulario
        String email = request.getParameter("email");
        String title = request.getParameter("title");
        String artist = request.getParameter("artist");
        String album = request.getParameter("album");
        String genre = request.getParameter("genre");
        String songUrl = request.getParameter("songUrl");
        String releaseDate = request.getParameter("releaseDate");
        String description = request.getParameter("description");
        String videoUrl = request.getParameter("videoUrl");
        String durationStr = request.getParameter("duration");
        
        // Validar campos obligatorios
        if (email == null || email.trim().isEmpty()) {
            throw new ValidationException("El campo 'email' es obligatorio");
        }
        if (title == null || title.trim().isEmpty()) {
            throw new ValidationException("El campo 'title' es obligatorio");
        }
        if (artist == null || artist.trim().isEmpty()) {
            throw new ValidationException("El campo 'artist' es obligatorio");
        }
        if (durationStr == null || durationStr.trim().isEmpty()) {
            throw new ValidationException("El campo 'duration' es obligatorio");
        }
        
        // Validar formato de email
        if (!Validator.isValidEmail(email)) {
            throw new ValidationException("El formato del email no es válido");
        }
        
        // Validar y convertir duración
        int duration;
        try {
            duration = Integer.parseInt(durationStr);
            if (duration <= 0) {
                throw new ValidationException("La duración debe ser un número positivo");
            }
            if (duration > 3600) { // Máximo 1 hora
                throw new ValidationException("La duración no puede exceder 3600 segundos");
            }
        } catch (NumberFormatException e) {
            throw new ValidationException("La duración debe ser un número entero válido");
        }
        
        // Validar formato de fecha (si se proporciona)
        if (releaseDate != null && !releaseDate.trim().isEmpty() && !Validator.isValidDate(releaseDate)) {
            throw new ValidationException("El formato de fecha debe ser YYYY-MM-DD");
        }
        
        // Crear y retornar la canción
        return new Song(
            0, // ID temporal, será reemplazado por el DAO
            email.trim(),
            title.trim(),
            artist.trim(),
            album != null ? album.trim() : "",
            genre != null ? genre.trim() : "",
            songUrl != null ? songUrl.trim() : "",
            releaseDate != null ? releaseDate.trim() : "",
            description != null ? description.trim() : "",
            videoUrl != null ? videoUrl.trim() : "",
            duration
        );
    }
    
    private void addSongToDatabase(Song song) throws DatabaseException {
        try {
            songDAO.addSong(song);
        } catch (Exception e) {
            throw new DatabaseException("Error al guardar la canción: " + e.getMessage());
        }
    }
    
}