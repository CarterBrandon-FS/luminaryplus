import { Link, useParams } from "react-router-dom";
import "../styles/Genres.css";

const genreList = {
  movie: [
    "Action",
    "Adventure",
    "Animation",
    "Comedy",
    "Crime",
    "Documentary",
    "Drama",
    "Family",
    "Fantasy",
    "Horror",
    "History",
    "Horror",
    "Music",
    "Romance",
    "Science Fiction",
    "Thriller",
    "War",
    "Western",
  ],

  tv: [
    "Action",
    "Adventure",
    "Animation",
    "Comedy",
    "Crime",
    "Documentary",
    "Drama",
    "Family",
    "Fantasy",
    "Horror",
    "History",
    "Horror",
    "Music",
    "Romance",
    "Science Fiction",
    "Thriller",
    "War",
    "Western",
  ],

  kids: [
    "Action",
    "Adventure",
    "Animation",
    "Comedy",
    "Educational",
    "Family",
    "Fantasy",
    "Mystery",
    "Science Fictional",
  ],
};

function Genres() {
  const { mediaType } = useParams();

  const genres = genreList[mediaType] || genreList.movie;

  const titles = {
    movie: "Movie Genres",
    tv: "TV Show Genres",
    kids: "Kids & Family Genres",
  };

  const title = titles[mediaType] || titles.movie;

  return (
    <main className="genres-page">
      <h1>{title}</h1>
      <p>Choose a genre to explore titles.</p>

      <div className="genre-grid">
        {genres.map((genre) => (
          <Link
            key={genre}
            className="genre-card"
            to={`/search?query=${encodeURIComponent(genre)}`}
          >
            {genre}
          </Link>
        ))}
      </div>
    </main>
  );
}

export default Genres;
