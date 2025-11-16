/*
 *	=========================================================================
 *	Nombre del Archivo		Documento [SongDAOImpl.java]
 *	Descripcion				Controla la logica con el archivo csv
 *	del sistema
 *	@author jjurquia@unah.hn
 *	@version 0.1.1
 *	@date 2025/11/13
 *	@since 2025/11/12
 * 	==========================================================================
 * 
 * */

package unah.poo;

import java.io.*;
import java.util.ArrayList;
import java.util.List;

public class SongDAO {

	private static final String FOLDER_NAME = "song_data";
	private static final String FILE_NAME = "songs.csv";
	private static final String FILE_PATH = FOLDER_NAME + File.separator + FILE_NAME;
	private static final String CSV_HEADER = "ID,Email,Title,Artist,Album,Genre,SongUrl,ReleaseDate,Description,VideoUrl,Duration";
	private static final String DELIMITER = ",";

	public void setup() {
		try {
			File folder = new File(FOLDER_NAME);
			if (!folder.exists()) {
				boolean foldersCreated = folder.mkdirs();
				if (foldersCreated) {
					System.out.println("Directorio creado: " + folder.getAbsolutePath());
				} else {
					System.err.println("No se pudo crear el directorio: " + folder.getAbsolutePath());
					return;
				}
			}

			File csvFile = new File(FILE_PATH);
			if (!csvFile.exists()) {
				boolean fileCreated = csvFile.createNewFile();
				if (fileCreated) {
					System.out.println("Archivo CSV creado: " + csvFile.getAbsolutePath());
					writeLine(CSV_HEADER, false);
				} else {
					System.err.println("No se pudo crear el archivo: " + csvFile.getAbsolutePath());
				}
			} else {
				System.out.println("Archivo CSV ya existe: " + csvFile.getAbsolutePath());
			}
		} catch (IOException e) {
			System.err.println("Error crítico en setup: " + e.getMessage());
		}
	}

	public void addSong(Song song) {
		ensureFileExists();

		int newId = generateNextId();
		song.setId(newId);

		String dataLine = song.toCSV();
		writeLine(dataLine, true);
		System.out.println("Canción guardada: " + song.getTitle() + " (ID: " + newId + ")");
	}

	private int generateNextId() {
		List<Song> allSongs = getAllSongs();

		if (allSongs.isEmpty()) {
			return 1;
		}

		return allSongs.size() + 1;
	}

	private void writeLine(String dataLine, boolean append) {
		ensureFileExists();

		try (FileWriter fileWriter = new FileWriter(FILE_PATH, append);
				BufferedWriter bufferedWriter = new BufferedWriter(fileWriter)) {

			if (append) {
				bufferedWriter.newLine();
			}
			bufferedWriter.write(dataLine);

		} catch (IOException e) {
			System.err.println("Error de escritura en CSV: " + e.getMessage());
		}
	}

	public List<Song> getAllSongs() {
		List<Song> songs = new ArrayList<>();

		if (!isFileReady()) {
			System.err.println("Archivo no disponible para lectura: " + FILE_PATH);
			return songs;
		}

		try (FileReader fileReader = new FileReader(FILE_PATH);
				BufferedReader bufferedReader = new BufferedReader(fileReader)) {

			String line;
			boolean isHeader = true;

			while ((line = bufferedReader.readLine()) != null) {
				if (isHeader) {
					isHeader = false;
					continue;
				}

				String[] fields = line.split(DELIMITER, -1);

				if (fields.length == 11) {
					try {
						int id = Integer.parseInt(fields[0].trim());
						String email = fields[1];
						String title = fields[2];
						String artist = fields[3];
						String album = fields[4];
						String genre = fields[5];
						String songUrl = fields[6];
						String releaseDate = fields[7];
						String description = fields[8];
						String videoUrl = fields[9];
						int duration = Integer.parseInt(fields[10].trim());

						songs.add(new Song(id, email, title, artist, album, genre, songUrl, releaseDate, description,
								videoUrl, duration));
					} catch (NumberFormatException e) {
						System.err.println("Error parseando línea: " + line);
					}
				} else {
					System.err.println("Línea con formato incorrecto (esperados 11 campos, encontrados " + fields.length
							+ "): " + line);
				}
			}

		} catch (FileNotFoundException e) {
			System.err.println("Archivo no encontrado: " + FILE_PATH + " - Ejecuta setup() primero.");
		} catch (IOException e) {
			System.err.println("Error de lectura de archivo: " + e.getMessage());
		}

		return songs;
	}

	public List<Song> searchSongs(String searchText) {
		List<Song> allSongs = getAllSongs();
		List<Song> foundSongs = new ArrayList<>();

		if (searchText == null || searchText.trim().isEmpty()) {
			return allSongs;
		}

		String searchLower = searchText.toLowerCase().trim();

		for (Song song : allSongs) {
			boolean matches = String.valueOf(song.getId()).equals(searchLower)
					|| song.getTitle().toLowerCase().equals(searchLower)
					|| song.getArtist().toLowerCase().equals(searchLower)
					|| song.getAlbum().toLowerCase().equals(searchLower)
					|| song.getGenre().toLowerCase().equals(searchLower) 
					|| song.getReleaseDate().equals(searchLower)
					|| String.valueOf(song.getDuration()).equals(searchLower);

			if (matches) {
				foundSongs.add(song);
			}
		}

		return foundSongs;
	}

	public boolean clearDataModel() {
		try {
			ensureFileExists();
			writeLine(CSV_HEADER, false);
			System.out.println("Datos de canciones eliminados. Archivo reiniciado.");
			return true;
		} catch (Exception e) {
			System.err.println("Error al limpiar los datos: " + e.getMessage());
			return false;
		}
	}

	private boolean isFileReady() {
		File csvFile = new File(FILE_PATH);
		return csvFile.exists() && csvFile.isFile() && csvFile.canRead();
	}

	private void ensureFileExists() {
		File csvFile = new File(FILE_PATH);
		if (!csvFile.exists()) {
			System.out.println("Archivo no encontrado, ejecutando setup...");
			setup();
		}
	}
}