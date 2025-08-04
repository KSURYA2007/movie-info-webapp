import React, { useEffect, useState } from "react";
import Navbar from "./component/navbar";
import Mylist from "./component/Mylist";
import Home from "./component/Home";

import { BrowserRouter, Routes, Route } from "react-router";
import Banner from "./component/Banner";

function App() {
  let[wathlist,setwachlist]=useState([])

  let handlewatchlist=(movieobj)=>{
    let newwachlist=[...wathlist,movieobj]
    localStorage.setItem('movies',JSON.stringify(newwachlist))
    setwachlist(newwachlist)
    console.log(newwachlist)
  }


useEffect(() => {
  let moviesgetload = localStorage.getItem('movies');
  if (moviesgetload) {
    setwachlist(JSON.parse(moviesgetload));
  }
}, []); 

  let handlewatchdel = (movieobj) => {
  let newwachlistafterdelete = wathlist.filter((m) => m.id !== movieobj.id);
  setwachlist(newwachlistafterdelete);
  localStorage.setItem('movies', JSON.stringify(newwachlistafterdelete));
};
  return (
    <>
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<><Banner/><Home handlewatchlist={handlewatchlist} wathlist={wathlist} handlewatchdel={handlewatchdel}/></>} />
          <Route path="/mylist" element={<Mylist wathlist={wathlist} handlewatchdel={handlewatchdel} setwachlist={setwachlist}/>} />
        </Routes>
      </BrowserRouter>
    </div>
    </>
    
  );
}

export default App;
