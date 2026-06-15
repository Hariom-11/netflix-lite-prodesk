import { useEffect, useState } from "react";

import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

import { getPopularMovies, searchMovies, } from "../services/tmdb";

function Home() {
    const [movies, setMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] =useState(true);


    useEffect(() => {
        loadPopularMovies();
    }, []);



    const loadPopularMovies = async () => {
        try {
            setLoading(true);

            const data =
                await getPopularMovies();

            setMovies(data.results || []);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        if (!searchTerm.trim()) {
            loadPopularMovies();
            return;
        }

        try {
            setLoading(true);

            const data =
                await searchMovies(searchTerm);

            setMovies(data.results || []);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <h1>Netflix lite Movie Explorer</h1>

            <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                handleSearch={handleSearch}
            />

            {loading ? (
                <h2>Loading...</h2>
            ) : (
                <div className="movies-grid">
                    {movies.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;