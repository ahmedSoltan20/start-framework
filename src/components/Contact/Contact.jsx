import React from "react";

export default function Contact() {
  return (
    <>
      <div className="contact">
        <div className="title text-center">
          <h1 className="fw-bold fs-1 py-3 color">CONTACT SECTION</h1>
          <div className="star d-flex justify-content-center align-items-center gap-3">
            <div className="line bg-nav"></div>
            <i className="fa-solid fa-star"></i>
            <div className="line bg-nav "></div>
          </div>
        </div>

        <div className="container my-5">
          <form className="w-50 m-auto">
            <input
              type="text"
              name="username"
              id="username"
              placeholder="User Name"
              className=" form-control form-control-lg  border-0 border-bottom mb-5 mt-5"
            />
            <input
              type="number"
              name="username"
              id="username"
              placeholder="User Age"
              className=" form-control form-control-lg  border-0 border-bottom mb-5"
            />
            <input
              type="email"
              name="username"
              id="username"
              placeholder="User Email"
              className=" form-control form-control-lg  border-0 border-bottom mb-5"
            />
            <input
              type="password"
              name="username"
              id="username"
              placeholder="User Password"
              className=" form-control form-control-lg  border-0 border-bottom mb-3"
            />

            <button className=" border-0  text-white rounded-3 py-2 px-3">send Massage</button>

          </form>
        </div>
      </div>
    </>
  );
}
