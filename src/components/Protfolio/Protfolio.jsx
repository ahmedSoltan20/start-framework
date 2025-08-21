import React from "react";
import port1 from "../../assets/port1.png";
import port2 from "../../assets/port2.png";
import port3 from "../../assets/port3.png";
import Card from "../Card/Card";

export default function Protfolio() {
  let images = [
    { id: "img1", img: port1 },
    { id: "img2", img: port2 },
    { id: "img3", img: port3 },
    { id: "img4", img: port1 },
    { id: "img5", img: port2 },
    { id: "img6", img: port3 },
  ];
  return (
    <>
      <div className="protfolio">
        <div className="title text-center">
          <h1 className="fw-bold fs-1 py-3 color">PROTFOLIO COMPONENT</h1>
          <div className="star d-flex justify-content-center align-items-center gap-3">
            <div className="line bg-nav"></div>
            <i className="fa-solid fa-star"></i>
            <div className="line bg-nav "></div>
          </div>
        </div>

        <div className="container py-3">
          <div className="row g-5">
            {images.map((img) => (
              <Card key={img.id} img={img} />
            ))}

            {images.map((img) => (
              <>
                <div
                  key={img.id}
                  className="modal fade m-0"
                  id={img.id}
                  tabIndex={-1}
                  aria-labelledby="exampleModalLabel"
                  aria-hidden="true"
                >
                  <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content ">
                      <div className="modal-body p-0 ">
                        <img
                          src={img.img}
                          alt=""
                          className="w-100 d-block rounded-3"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
