import React from "react";
let style = " text-white font-bold text-6xl";
let style2 = "font-semibold text-2xl text-gray-300 mb-20";
export default function SecondSection() {
  return (
    <div className="flex items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <div className="flex flex-col text-center md:text-left ">
          <div className="flex flex-col gap-3">
            <h1 className={style}>HTML</h1>
            <p className={style2}>4 Years Experience</p>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className={style}>Accessibility</h1>
            <p className={style2}>4 Years Experience</p>
          </div>
        </div>
        {/* second section*/}
        <div className="flex flex-col  text-center md:text-left">
          <div className="flex flex-col gap-3">
            <h1 className={style}>CSS</h1>
            <p className={style2}>4 Years Experience</p>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className={style}>React</h1>
            <p className={style2}>3 Years Experience</p>
          </div>
        </div>
        {/* third section */}
        <div className="flex flex-col text-center md:text-left">
          <div className="flex flex-col gap-3">
            <h1 className={style}>Javascript</h1>
            <p className={style2}>4 Years Experience</p>
          </div>
          <div className=" flex flex-col gap-3">
            <h1 className={style}>Sass</h1>
            <p className={style2}>3 Years Experience</p>
          </div>
        </div>
      </div>
    </div>
  );
}
