import React, { useEffect, useState, useRef } from 'react';
import PropTypes from 'prop-types';

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = (props) => {
   const [seconds, setSeconds] = useState(0);
   const timerRef = useRef(null);

   useEffect(() => {
      start();
      return stop;
   }, []);

   const start = () => {
      if (!timerRef.current) {
         timerRef.current = setInterval(() => setSeconds(sec => sec + 1), 1000);
      }
   };

   const stop = () => {
      clearInterval(timerRef.current);
      timerRef.current = null;
   };

   const reset = () => {
      stop();
      setSeconds(0);
   };
   const digits = String(seconds).padStart(6, '0').split('');
   return (
      <div className="bigCounter d-flex justify-content-center">         
         <div className="counter-container">
         <div className="calendar"><i className="far fa-clock"></i></div>
            {digits.map((dig, i) => (
               <div key={i} className="counter-box">{dig}</div>
            ))}
         </div>

         <div className='botton'>
            <button className="btn btn-primary m-2" onClick={start}>Start</button>
            <button className="btn btn-danger m-2" onClick={stop}>Stop</button>
            <button className="btn btn-warning m-2" onClick={reset}>Reset</button>
         </div>
      </div>


   );
};

//Home.propTypes = {
//	digitSix: PropTypes.number,
//	digitFive: PropTypes.number,
//	digitFour: PropTypes.number,
//	digitThree: PropTypes.number,
//	digitTwo: PropTypes.number,
//	digitOne: PropTypes.number
//}
export default Home;