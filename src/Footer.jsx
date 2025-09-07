import React from "react";

export default function Footer() {
  return (
    <div className="bg-[#242424]">
      <div className="flex justify-center items-center">
        <div className="flex-col">
          <h1 className="text-white text-5xl">Contact</h1>
          <div style={{
            width:'450px',
            marginTop:'30px',
            fontWeight:'500'
          }}>
            <p className="text-white">
              I would love to hear about your project and how I could help.
              Please fill in the form, and I’ll get back to you as soon as
              possible.
            </p>
          </div>
        </div>
        <div>
      <h1> Name</h1>
        </div>
      </div>
    </div>
  );
}
