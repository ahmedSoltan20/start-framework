import React from "react";
import avatar from "../../assets/avatar.svg"

export default function Home() {
  return (
    <div className="home vh-80 d-flex justify-content-center align-items-center" >
      <div className="inner-home text-center text-white">
        <img src={avatar} alt="avatar" className="avatar" />
        <h1 className="fw-bold fs-1 py-3">START FRAMEWORK</h1>
        
        <div className="star d-flex justify-content-center align-items-center gap-3">
          <div className="line"></div>
          <i className="fa-solid fa-star"></i>
          <div className="line"></div>
        </div>
        <p className="py-3">Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </div>
  );
}
