import React from "react";
import "./App.css";
import Header from "./Header";
import Cards from "./Cards";
import img1 from "./assets/Nature-1.jpg";
import img2 from "./assets/Nature-2.jpg";
import img3 from "./assets/Nature-3.jpg";

function App() {
  return (
    <>
      <Header />

      <Cards heading="Nature is peace" img={img1} />
      <Cards heading="Nature is Satisfying " img={img2} />
      <Cards heading="Nature is eternal" img={img3} />
    </>
  );
}

export default App;
