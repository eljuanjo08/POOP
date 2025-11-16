/*
 *	=========================================================================
 *	Nombre del Archivo		Documento [Song.java]
 *	Descripcion				Genera el formato o abstraccion de las canciones
 *	del sistema
 *	@author jjurquia@unah.hn
 *	@version 0.1.1
 *	@date 2025/11/13
 *	@since 2025/11/12
 * 	==========================================================================
 * 
 * */

package unah.poo;

public class Song {
	private int id;
	private String email;
	private String title;
	private String artist;
	private String album;
	private String genre;
	private String songUrl;
	private String releaseDate;
	private String description;
	private String videoUrl;
	private int duration;

	public Song(int id, String email, String title, String artist, String album, String genre, String songUrl,
			String releaseDate, String description, String videoUrl, int duration) {
		this.id = id;
		this.email = email;
		this.title = title;
		this.artist = artist;
		this.album = album;
		this.genre = genre;
		this.songUrl = songUrl;
		this.releaseDate = releaseDate;
		this.description = description;
		this.videoUrl = videoUrl;
		this.duration = duration;
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getArtist() {
		return artist;
	}

	public void setArtist(String artist) {
		this.artist = artist;
	}

	public String getAlbum() {
		return album;
	}

	public void setAlbum(String album) {
		this.album = album;
	}

	public String getGenre() {
		return genre;
	}

	public void setGenre(String genre) {
		this.genre = genre;
	}

	public String getSongUrl() {
		return songUrl;
	}

	public void setSongUrl(String songUrl) {
		this.songUrl = songUrl;
	}

	public String getReleaseDate() {
		return releaseDate;
	}

	public void setReleaseDate(String releaseDate) {
		this.releaseDate = releaseDate;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getVideoUrl() {
		return videoUrl;
	}

	public void setVideoUrl(String videoUrl) {
		this.videoUrl = videoUrl;
	}

	public int getDuration() {
		return duration;
	}

	public void setDuration(int duration) {
		this.duration = duration;
	}

	public String toCSV() {
		return String.format("%d,%s,%s,%s,%s,%s,%s,%s,%s,%s,%d", this.id, this.email, this.title, this.artist,
				this.album, this.genre, this.songUrl, this.releaseDate, this.description, this.videoUrl, this.duration);
	}

	public int getSongId() {
		return this.id;
	}

	@Override
	public String toString() {
		return String.format(
				"Song [ID: %d, Título: %s, Artista: %s, Álbum: %s, Género:\n %s, Fecha: %s, Duración: %d segundos]",
				this.id, this.email, this.title, this.artist, this.album, this.genre, this.songUrl, this.releaseDate,
				this.description, this.videoUrl, this.duration);
	}
}