import { useEffect, useState } from "react"
import MoviesCard from "./MoviesCard"

const Movies = () => {
  // Step 1: state to store the API data
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  // Step 2: call the API once when the component loads
  useEffect(() => {
    fetch("https://api.tvmaze.com/search/shows?q=batman")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data)
        setLoading(false)
      })
      .catch((err) => {
        console.log("API error:", err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="p-5">
      <div className="text-center text-3xl font-bold p-4 mt-6">
        Trending Movies
      </div>

      {loading && <p className="text-center">Loading...</p>}

      {/* Step 3: loop over the data and send image + name to each card */}
      <div className="flex flex-row flex-wrap justify-center gap-8 mt-4">
        {movies.map((item) => (
          <MoviesCard
            key={item.show.id}
            poster={item.show.image?.medium}
            name={item.show.name}
            language = {item.show.language}
            rating = {item.rating}
          />
        ))}
      </div>
    </div>
  )
}

export default Movies
