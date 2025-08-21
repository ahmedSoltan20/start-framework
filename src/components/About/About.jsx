import React from "react";

export default function About() {
  return (
    <>
      <div className="about vh-80 d-flex justify-content-center align-items-center flex-column">
        <div className="inner- text-center text-white">
          <h1 className="fw-bold fs-1 py-3">ABOUT COMPONENT</h1>

          <div className="star d-flex justify-content-center align-items-center gap-3">
            <div className="line"></div>
            <i className="fa-solid fa-star"></i>
            <div className="line"></div>
          </div>
        </div>
        <div className="content-about text-white my-3 ">
          <div className="row">
            <div className="col-md-6">
              <div className="inner">
                <p>
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes the complete source files including HTML,
                  CSS, and JavaScript as well as optional SASS stylesheets for
                  easy customization.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="inner">
                <p>
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes the complete source files including HTML,
                  CSS, and JavaScript as well as optional SASS stylesheets for
                  easy customization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
