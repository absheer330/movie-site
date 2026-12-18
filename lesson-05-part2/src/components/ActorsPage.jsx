import { useState } from "react";
import ActorList from "./ActorList.jsx";
import ActorsToolbar from "./ActorsToolbar.jsx";
import MovieList from "./MovieList.jsx";
import { actors } from "../data/actors.js";
import { movies } from "../data/movies.js";

function ActorsPage() {
  const [query, setQuery] = useState("");
  const [onlyOscars, setOnlyOscars] = useState(false);
  const [country, setCountry] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [selectedActorId, setSelectedActorId] = useState(null);

  const popularActors = actors.filter(actor => actor.popularity >= 90);
  const countries = [...new Set(actors.map(actor => actor.country))];
  const text = query.trim().toLowerCase();

  let shownActors = actors;
  if (text !== "") {
    shownActors = shownActors.filter(actor =>
      actor.name.toLowerCase().includes(text)
    );
  }
  if (country !== "all") {
    shownActors = shownActors.filter(actor => actor.country === country);
  }
  if (onlyOscars) {
    shownActors = shownActors.filter(actor => actor.oscars > 0);
  }
  shownActors = [...shownActors].sort(compareActors);

  const isFiltered = text !== "" || country !== "all" || onlyOscars;

  const selectedActor = actors.find(actor => actor.id === selectedActorId);
  const selectedMovies = selectedActor
    ? movies.filter(movie => selectedActor.movieIds.includes(movie.id))
    : [];

  function compareActors(a, b) {
    if (sortBy === "age") {
      return b.birthYear - a.birthYear;
    }
    if (sortBy === "popularity") {
      return b.popularity - a.popularity;
    }
    if (sortBy === "movies") {
      return b.movieIds.length - a.movieIds.length;
    }
    return a.name.localeCompare(b.name);
  }

  function resetFilters() {
    setQuery("");
    setCountry("all");
    setOnlyOscars(false);
  }

  return (
    <>
      <section className="page__intro">
        <h1>השחקנים</h1>
        <p>מי משחק בסרטים שבקטלוג שלנו.</p>
      </section>

      {selectedActor && (
        <section className="actor-movies">
          <button
            className="btn actor-movies__close"
            onClick={() => setSelectedActorId(null)}
          >
            סגירה
          </button>
          <MovieList
            title={`הסרטים של ${selectedActor.name}`}
            movies={selectedMovies}
          />
        </section>
      )}

      <ActorList
        title="שחקנים פופולריים"
        actors={popularActors}
        selectedId={selectedActorId}
        onSelect={setSelectedActorId}
      />

      <div className="toolbar">
        <ActorsToolbar
          query={query}
          onQueryChange={setQuery}
          country={country}
          onCountryChange={setCountry}
          countries={countries}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
        <button
          className={onlyOscars ? "btn btn--active" : "btn"}
          onClick={() => setOnlyOscars(!onlyOscars)}
        >
          רק זוכי אוסקר
        </button>
        {isFiltered && (
          <button className="btn" onClick={resetFilters}>
            ניקוי
          </button>
        )}
      </div>

      <ActorList
        title={`כל השחקנים (${shownActors.length})`}
        actors={shownActors}
        selectedId={selectedActorId}
        onSelect={setSelectedActorId}
      />
    </>
  );
}

export default ActorsPage;