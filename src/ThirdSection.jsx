import img4 from "./assets/img4.jpg";
import img5 from "./assets/img5.png";
import img6 from "./assets/img6.png";
import img7 from "./assets/img7.png";
import img8 from "./assets/Bitmap (6).png";
import img9 from "./assets/Bitmap (7).png";

export default function ThirdSection() {
  return (
    <div className="flex flex-col justify-center items-center mt-20">
      <div className="flex flex-col sm:flex-row gap-10">
        <div className="flex flex-col">
          <img src={img4} />
          <h1 className="text-white font-bold text-2xl mt-3">
            DESIGN PORTFOLIO
          </h1>
          <div className="flex gap-4">
            <h4 className="text-white">HTML</h4>
            <h4 className="text-white">CSS</h4>
          </div>
        </div>

        <div className="flex flex-col">
          <img className="w-[540px]" src={img5} />
          <h1 className="text-white font-bold text-2xl mt-3">
            E-LEARNING LANDING PAGE
          </h1>
          <div className="flex gap-4">
            <h4 className="text-white">HTML</h4>
            <h4 className="text-white">CSS</h4>
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-10 mt-10">
        <div className="flex flex-col">
          <img className="w-[540px]" src={img6} />
          <h1 className="text-white font-bold text-2xl mt-3">TODO WEB APP</h1>
          <div className="flex gap-4">
            <h4 className="text-white">HTML</h4>
            <h4 className="text-white">CSS</h4>
            <h4 className="text-white">JAVASCRIPT</h4>
          </div>
        </div>

        <div className="flex flex-col">
          <img className="w-[540px]" src={img7} />
          <h1 className="text-white font-bold text-2xl mt-3">
            ENTERTAINMENT WEB APP
          </h1>
          <div className="flex gap-4">
            <h4 className="text-white">HTML</h4>
            <h4 className="text-white">CSS</h4>
            <h4 className="text-white">JAVASCRIPT</h4>
          </div>
        </div>
      </div>
      <div className=" flex flex-col sm:flex-row gap-10 mt-10">
        <div className="flex flex-col">
          <img className="w-[540px]" src={img8} />
          <h1 className="text-white font-bold text-2xl mt-3">MEMORY GAME</h1>
          <div className="flex gap-4">
            <h4 className="text-white">HTML</h4>
            <h4 className="text-white">CSS</h4>
            <h4 className="text-white">JAVASCRIPT</h4>
          </div>
        </div>

        <div className="flex flex-col">
          <img className="w-[540px]" src={img9} />
          <h1 className="text-white font-bold text-2xl mt-3">
            ART GALLERY SHOWCASE
          </h1>
          <div className="flex gap-4">
            <h4 className="text-white">HTML</h4>
            <h4 className="text-white">CSS</h4>
            <h4 className="text-white">JAVASCRIPT</h4>
          </div>
        </div>
      </div>
    </div>
  );
}
