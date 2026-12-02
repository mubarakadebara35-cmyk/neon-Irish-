import React from "react";
import Slider from "../components/Slider";
import NowShowing from "../components/NowShowing";
import ComingSoon from "../components/ComingSoon";

const Home = () => {
  return (
    <div>
      <Slider />
      <NowShowing />
      <ComingSoon />
    </div>
  );
};

export default Home;