import React from 'react'
import ReactDOM from 'react-dom/client'
import PropTypes from 'prop-types'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Home from './components/Home';

const root = ReactDOM.createRoot(document.getElementById("root"));

let counter = 0;
// render the react app
setInterval(() => {
  counter++;
  root.render(
    <React.StrictMode>
      <Home/>
    </React.StrictMode>
  );
}, 1000);
