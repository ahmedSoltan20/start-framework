import React from "react";
import port1 from "../../assets/port1.png";
import port2 from "../../assets/port1.png";
import port3 from "../../assets/port1.png";

export default function Card(props) {
  let { img } = props;
  return (
    <>
      <div className="col-md-6 col-lg-4">
        <div
          className="item position-relative "
          data-bs-toggle="modal"
          data-bs-target={`#${img.id}`}
        >
          <img src={img.img} alt={img.id} className="w-100 rounded-3 " />
          <div className="layar position-absolute top-0 start-0 end-0 bottom-0 rounded-3 text-white fw-bold d-flex justify-content-center align-items-center">
            <i class="fa-solid fa-plus"></i>
          </div>
        </div>
      </div>
    </>
  );
}
