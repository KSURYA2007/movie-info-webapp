import React from "react";

function Moviecard({ poster_path, name, movieobj, handlewatchlist, wathlist,handlewatchdel }) {
  const imageUrl = poster_path
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : "https://via.placeholder.com/200x300?text=No+Image";

  function handlecross(movieobj, wathlist) {
    for (let i = 0; i < wathlist.length; i++) {
      if (wathlist[i].id === movieobj.id) {
        return true;
      }
    }
    return false;
  }

  return (
    <>
      <div>
        <div
          className="w-[200px] md:h-[40vh] bg-cover ml-[20px] rounded-xl transform transition-transform duration-300 hover:scale-110 p-[20px] my-[20px] select-none"
          style={{ backgroundImage: `url(${imageUrl})` }}
        >
          {handlecross(movieobj, wathlist) ? (
            <div className="cursor-pointer text-none select-none  bg-black w-[30px] h-[30px] flex justify-center items-center rounded rounded-[50%]" onClick={()=>handlewatchdel(movieobj)}>
              &#10060;
            </div>
          ) : (
            <div
              onClick={() => handlewatchlist(movieobj)}
              className="cursor-pointer select-none bg-black w-[30px] h-[30px] flex justify-center items-center rounded rounded-[50%]"
            >
              &#128525;
            </div>
          )}
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <div
            className="tittle font-bold"
            style={{ backgroundColor: "black", opacity: 0.7, color: "white" }}
          >
            {name}
          </div>
        </div>
      </div>
    </>
  );
}

export default Moviecard;
