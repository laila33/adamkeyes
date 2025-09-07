import img1 from "./assets/img1.png";
import img2 from "./assets/img2.png";
import img3 from "./assets/img3.png";

export default function First() {
  return (
    <div className="flex items-center justify-center">
      <div className="container px-4 sm:px-6 md:px-10 lg:px-16 xl:px-50">
        <div className="flex flex-col md:flex-row">
          {/* image */}
          <div className="relative w-full md:w-[445px] h-auto md:h-[600px] sm:m-0 order-1 md:order-2">
            <img src={img2} className="w-full h-full" />
            <img
              className="absolute top-5 left-1/2 -translate-x-1/2 w-1/2"
              src={img3}
              alt=""
            />
          </div>

          {/* text */}
          <div className="flex-1 z-10 order-2 md:order-1 text-center md:text-left">
            <h4 className="text-white font-bold mt-5">adamkeyes </h4>
            <div className="flex flex-col">
              <h1 className="text-white font-bold text-lg sm:text-xl md:text-7xl mt-10">
                Nice to meet you!
              </h1>
              <h1 className="text-white font-bold text-xl sm:text-2xl md:text-7xl mb-10">
                I’m{" "}
                <span className="underline decoration-green-500 underline-offset-7">
                  Adam Keyes.
                </span>
              </h1>
              <div className="w-[350px] h-[100px] text-[#D9D9D9] mx-auto md:mx-0">
                <p className="text-white">
                  Based in the UK, I’m a front-end developer passionate about
                  building accessible web apps that users love.
                </p>
              </div>
              <span className="text-white underline decoration-green-500 underline-offset-7">
                Contact Me
              </span>
            </div>
          </div>
        </div>
        <div
          className="flex items-center justify-center mb-5"
          style={{
            width: "100%",
            height: "1px",
            backgroundColor: "white",
            marginTop: "8rem",
          }}
        >
          {" "}
        </div>
      </div>
    </div>
  );
}
