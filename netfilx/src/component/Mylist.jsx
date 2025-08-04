import React, { useState } from "react";

function Mylist({ wathlist, handlewatchdel, setwachlist }) {
  const [selectedGenre, setSelectedGenre] = useState("All");

  const [search, setsearch] = useState("");
  const searching = (e) => {
    setsearch(e.target.value);
  };

  const sortWatchlistasc = () => {
    const sorted = [...wathlist].sort((a, b) => {
      return a.vote_average - b.vote_average;
    });
    setwachlist(sorted);
  };

  const sortWatchlistdec = () => {
    const sorted = [...wathlist].sort((a, b) => {
      return b.vote_average - a.vote_average;
    });
    setwachlist(sorted);
  };
  const genreMap = {
    28: "Action",
    12: "Adventure",
    16: "Animation",
    35: "Comedy",
    80: "Crime",
    99: "Documentary",
    18: "Drama",
    10751: "Family",
    14: "Fantasy",
    36: "History",
    27: "Horror",
    10402: "Music",
    9648: "Mystery",
    10749: "Romance",
    878: "Science Fiction",
    10770: "TV Movie",
    53: "Thriller",
    10752: "War",
    37: "Western",
  };

  return (
    <>
      <div className="select-none">
        <div className="flex flex-warp justify-center space-x-3">
          <div
            onClick={() => setSelectedGenre("All")}
            className={`w-[100px] cursor-pointer font-bold rounded-[5px] flex justify-center ${
              selectedGenre === "All" ? "bg-red-700" : "bg-white text-black"
            }`}
          >
            All Genre
          </div>
          <div
            onClick={() => setSelectedGenre("Action")}
            className={`w-[100px] cursor-pointer font-bold rounded-[5px] flex justify-center ${
              selectedGenre === "Action" ? "bg-red-700" : "bg-white text-black"
            }`}
          >
            Action
          </div>
          <div
            onClick={() => setSelectedGenre("Crime")}
            className={`w-[100px] cursor-pointer font-bold rounded-[5px] flex justify-center ${
              selectedGenre === "Crime" ? "bg-red-700" : "bg-white text-black"
            }`}
          >
            Crime
          </div>
        </div>
        <div className="flex justify-center my-[20px]">
          <input
            type="text"
            name=""
            id=""
            className="bg-white rounded-[5px] text-black w-[200px] pl-[10px]"
            placeholder="Search Movies"
            onChange={searching}
            value={search}
          />
        </div>
        <div className="text-red-600 overflow-hidden">
          <table className="w-full">
            <thead className="text-red-600 border border-white rounded m-[20px] overflow-hidden text-left">
              <tr>
                <th></th>
                <th>Name</th>
                <th>
                  <div className="flex flex-warp gap-x-4 ml-[-40px]">
                    <div
                      className="hover:text-white cursor-pointer"
                      onClick={sortWatchlistasc}
                    >
                      &#11167;
                    </div>
                    Rating
                    <div
                      className="hover:text-white cursor-pointer"
                      onClick={sortWatchlistdec}
                    >
                      &#11165;
                    </div>
                  </div>
                </th>
                <th>Popularity</th>
                <th>Genre</th>
              </tr>
            </thead>

            <tbody className="text-white border border-white rounded m-[20px] overflow-hidden">
              <tr></tr>

              {wathlist
                .filter((movieobj) => {
                  const matchesSearch = movieobj.original_title
                    ?.toLowerCase()
                    .includes(search.toLowerCase());

                  const movieGenres = (movieobj.genre_ids || []).map(
                    (id) => genreMap[id] || "Unknown"
                  );

                  const matchesGenre =
                    selectedGenre === "All" ||
                    movieGenres.includes(selectedGenre);

                  return matchesSearch && matchesGenre;
                })

                .map((movieobj) => (
                  <tr key={movieobj.id} className="border">
                    <td className="w-[250px] pl-[60px]">
                      <img
                        src={`https://image.tmdb.org/t/p/w500${movieobj.poster_path}`}
                        className="w-[200px] h-[200px] p-[20px]"
                        draggable={false}
                      />
                    </td>
                    <td className="w-[600px] pl-[50px] select-text">
                      {movieobj.original_title}
                    </td>
                    <td className="w-[140px]">{movieobj.vote_average}</td>
                    <td>{movieobj.popularity}</td>
                    <td className="w-[250px]">
                      <div className="w-[150px]">
                        {movieobj.genre_ids
                          .map((id) => genreMap[id])
                          .join(", ")}
                      </div>
                    </td>
                    <td
                      className="text-red-600 w-[100px] cursor-pointer"
                      onClick={() => handlewatchdel(movieobj)}
                    >
                      Delete
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Mylist;
