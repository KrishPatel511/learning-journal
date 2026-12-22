const NO_IMAGE = "https://placehold.co/210x295?text=No+Image"

const MoviesCard = ({ poster, name, language }) => {
  return (
    <div
      className="relative h-[40vh] w-[200px] bg-center bg-cover rounded-xl overflow-hidden shadow-lg hover:scale-110 duration-300 hover:cursor-pointer flex items-end"
      style={{ backgroundImage: `url(${poster || NO_IMAGE})` }}
    >
      <div className="text-white text-lg font-semibold text-center w-full p-2 bg-gray-900/60">
        {name} - {language}       
      </div>
    </div>
  )
}

export default MoviesCard
