// import React from 'react'

// function RandomImage() {
//   const images = [
//     "https://via.placeholder.com/300x200?text=Image+1",
//     "https://via.placeholder.com/300x200?text=Image+2",
//     "https://via.placeholder.com/300x200?text=Image+3",
//   ];

//   const [currentImage, setCurrentImage] = useState(images[0]);

//   function showRandomImage() {
//     const randomIndex = Math.floor(Math.random() * images.length);
//     setCurrentImage(images[randomIndex]);
//   }

// function Banner() {

//   return (
//     <div  className='md:h-[70vh] bg-cover' style={{backgroundImage: `url(${})`, marginTop: '-72px'}}>
//       <img src={currentImage} alt="Random" width="300" height="200" />
//       <br />
//       <button onClick={showRandomImage}>Show Random Image</button>
//     </div>
//   );
//   return (
//     <div className='md:h-[70vh] bg-cover' style={{backgroundImage: 'url({setCurrentImage})', marginTop: '-72px'}}></div>
//   )
// }

// export default Banner

import React, { useEffect, useState } from "react";
import "./Banner.css";

function Banner() {
  const images = [
    "https://www.re-thinkingthefuture.com/wp-content/uploads/2021/10/A5699-An-Architectural-Review-of-Money-Heist.jpg",
    "https://i.pinimg.com/736x/04/50/ed/0450ed3ab90ef975d5df172ab85bb700.jpg",
    "https://i.pinimg.com/736x/5d/ae/3c/5dae3c1d4256e594704c9c8f50130082.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8bDcEm125t7VaqIL_AVnBAU5v6whTBrJmag&s",
    "https://monsterattheendofthedream.com/wp-content/uploads/2015/08/theexorcist.jpg?w=590",
    "https://i.ytimg.com/vi/6oUgmSS0aZA/maxresdefault.jpg",
    "https://monsterattheendofthedream.com/wp-content/uploads/2015/08/theexorcist.jpg?w=590"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="banner-container">
      {images.map((image, index) => (
        <div
          key={index}
          className={`banner-slide ${index === currentIndex ? "active" : ""}`}
          style={{ backgroundImage: `url(${image})`, height:`700px`,width:`1600px`,zIndex:-1, marginTop:`2px`}}
        >
          {index === currentIndex && (
            <div className="banner-text"></div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Banner;
