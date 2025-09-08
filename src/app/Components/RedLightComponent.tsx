"use client"
import {useEffect, useState } from "react";
import "../Components/RedLightComponent.css";

const RedLightComponent = () => {
  let COLORS: any = {
    "green" : "green",
    "red" : "red",
    "yellow" : "yellow",
  }
  const [light, setLight] = useState("");
  const [running, setRunning] = useState(false);
  
  useEffect(() => {
    let timer: any;
    if (light === "green") {
      timer = setTimeout(() => setLight("red"), 5000); //120000
    } else if (light === "red") {
      timer = setTimeout(() => setLight("yellow"), 3000); //30000
    } else if (light === "yellow") {
      timer = setTimeout(() => setLight("green"), 1000); //10000
    }
    return () => clearTimeout(timer);
  },[light, running]);

  const handleClick = () => {
    if (!running) {
      setRunning(true);
      setLight("green");
    }
  };

  return ( <div className="div-center">
    <h1>Traffic Light Simulation</h1>
    <button
      className={`light-btn ${COLORS[light] ? `light-btn-${COLORS[light]}` : ""}`}
      onClick={handleClick}
    >{light ? light.toUpperCase() : "START"}</button>
  </div>
  );
};
export default RedLightComponent;
