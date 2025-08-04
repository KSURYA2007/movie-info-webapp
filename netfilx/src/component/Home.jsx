import React, { useEffect, useState } from "react";
import Moviecard from "./Moviecard";
import axios from "axios";
import Pagenation from "./pagenation";

function Home({ handlewatchlist,wathlist, handlewatchdel }) {
  const [movie, setmovie] = useState([]);
  const [pageNo, setpageNo] = useState(1);
  const [searchhome, setingsearch] = useState("");
 const filteredMovies = movie.filter((movieobj) =>
    movieobj.original_title.toLowerCase().includes(searchhome.toLowerCase())
  );

  const searchinghome = (e) => {
    setingsearch(e.target.value);
  };

  function pev() {
    if (pageNo == 1) {
      setpageNo(1);
    } else {
      setpageNo(pageNo - 1);
    }
  }

  function next() {
    setpageNo(pageNo + 1);
  }
  useEffect(() => {
    const fetchData = async () => {
      let url = "";
      if (searchhome.trim() === "") {
        url = `https://api.themoviedb.org/3/movie/popular?api_key=57c67ad681f49cf600a426f612197c80&language=en-US&page=${pageNo}`;
      } else {
        url = `https://api.themoviedb.org/3/search/movie?api_key=57c67ad681f49cf600a426f612197c80&language=en-US&query=${searchhome}&page=${pageNo}`;
      }

      try {
        const res = await axios.get(url);
        setmovie(res.data.results);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchData();
  }, [pageNo, searchhome]);
  return (
    <div>
      <div
        className="text-bold my-[-29px] ml-[20px]"
        style={{ color: "rgba(224, 224, 224, 1)" }}
      >
        New Release
      </div>
      <br />
      <br />
      <div className=" ml-[25px]">
        <input
          type="text"
          name=""
          id=""
          className="bg-white rounded-[5px] text-black w-[200px] pl-[10px]"
          placeholder="Search Movies"
          value={searchhome}
          onChange={searchinghome}
        />
      </div>
      <div className="flex flex-row flex-wrap gap-x-7">
        {(searchhome ? filteredMovies : movie).map((movieobj) => (
          <Moviecard
            key={movieobj.id}
            movieobj={movieobj}
            poster_path={movieobj.poster_path}
            name={movieobj.original_title}
            handlewatchlist={handlewatchlist}
            wathlist={wathlist}
            handlewatchdel={handlewatchdel}
          />
        ))}
      </div>

      {/* Only show pagination when not searching */}
      {searchhome.trim() === "" && (
        <Pagenation handepev={pev} handenext={next} pageno={pageNo} />
      )}
    </div>
  );
}

export default Home;

// https://api.themoviedb.org/3/movie/popular?api_key=57c67ad681f49cf600a426f612197c80&language=en-US&page=2
