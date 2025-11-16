package unah.poo;

import java.util.List;

public class SongDTO {

	public String toJson(List<Song> songs) {
		StringBuilder jsonBuilder = new StringBuilder();

		jsonBuilder.append("[\n");

		for (int i = 0; i < songs.size(); i++) {
			Song song = songs.get(i);
			String songJson = String.format(
					"  {\n" + 
					"    \"id\": %d,\n"+
					"    \"email\": \"%s\",\n" +
					"    \"title\": \"%s\",\n" +
					"    \"artist\": \"%s\",\n" +
					"    \"album\": \"%s\",\n" +
					"    \"genre\": \"%s\",\n" +
					"    \"songUrl\": \"%s\",\n" +
					"    \"releaseDate\": \"%s\",\n" +
					"    \"description\": \"%s\",\n" +
					"    \"videoUrl\": \"%s\",\n"+
					"    \"duration\": %d\n" +
					"  }",
					song.getId(), song.getEmail(), song.getTitle(), song.getArtist(), song.getAlbum(), song.getGenre(),
					song.getSongUrl(), song.getReleaseDate(), song.getDescription(), song.getVideoUrl(), song.getDuration());

			jsonBuilder.append(songJson);

			if (i < songs.size() - 1) {
				jsonBuilder.append(",\n");
			} else {
				jsonBuilder.append("\n");
			}
		}

		jsonBuilder.append("]");

		return jsonBuilder.toString();
	}
}