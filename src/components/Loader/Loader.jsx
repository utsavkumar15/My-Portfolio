import React, { useEffect, useState } from 'react'
import "./Loader.css";

const texts = [
  "Loading assets...",
  "Preparing portfolio...",
  "Building experience...",
  "Almost ready..."
];


const Loader = () => {

  const [count, setCount] = useState(0);
  const [textIndex,setTextIndex] = useState(0);
  const [hide, setHide] = useState(false);


  useEffect(() => {

    const counter = setInterval(() => {
      setCount((prev) => {
        if(prev >= 100)
        {
          clearInterval(counter);

          setTimeout(() => {
            setHide(true);
          }, 500);
          return 100;
        }

        return prev + 1;
      });
    }, 30);
    return () => clearInterval(counter);
  }, []);


  useEffect(() => {
    const textInterval = setInterval(() => {
      setTextIndex((prev) => {
        if(prev === texts.length -1){
          return prev;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(textInterval);
  }, []);

  return (
    <div className={`loader ${hide ? "loader-hide": ""}`}>
        <h1 className='loader-count'>{count}<span>%</span></h1>
        <p className='loader-text'>{texts[textIndex]}</p>
    </div>
  )
}

export default Loader
