import React from "react";

type Props = {};
// the cool looking yellow color #9fef00
//:TODO: add franmer motion and let the divs move from out to in

function Showcase({}: Props) {
  return (
    <div className="flex flex-col  max-w-7xl">
      <h1 className="text-4xl text-white">
        AI is everywhere <br />
        use it as an advanttage
      </h1>
      <div className="flex md:space-x-5 space-y-5 md:flex-row flex-col ">
        <div>
          <div className="flex md:w-[350px] space-y-5 hover:border-[#9fef00] hover:scale-105 transition-transform   md:h-[340px] h-[200px] w-[480px] flex-col p-8 border rounded-xl bg-[#051c25]">
            <h3 className="text-white">step 3</h3>
            <p className="text-white">some text</p>
            <img
              className="border rounded-xl md:w-[250px] md:h-[360px] w-[350px] h-[250px]"
              src=""
              alt="showcase1"
            />
          </div>
          <p className="text-white text-2xl p-2">dasdadadad</p>
          <p className="text-white p-2">new innovation</p>
        </div>
        <div>
          <div className="flex flex-col   md:w-[350px] space-y-5  hover:border-[#9fef00]  md:h-[340px] h-[200px] w-[480px] p-8 border rounded-xl bg-[#051c25]">
            <h3 className="text-white">step 3</h3>
            <p className="text-white">some text</p>
            <img
              className="border rounded-xl md:w-[250px] md:h-[360px] w-[350px] h-[250px]"
              src=""
              alt="showcase1"
            />
          </div>
          <p className="text-white text-2xl p-2">dasdadadad</p>
          <p className="text-white p-2">new innovation</p>
        </div>
        <div>
          <div className="flex space-y-5 md:w-[350px] hover:border-[#9fef00]   md:h-[340px] h-[200px] w-[480px] flex-col p-8 border rounded-xl bg-[#051c25]">
            <h3 className="text-white">step 3</h3>
            <p className="text-white">some text</p>
            <img
              className="border rounded-xl md:w-[250px] md:h-[360px] w-[350px] h-[250px]"
              src=""
              alt="showcase1"
            />
          </div>
          <p className="text-white text-2xl p-2">dasdadadad</p>
          <p className="text-white p-2">new innovation</p>
        </div>

        <div>
          <div className="flex space-y-5 md:w-[350px]  hover:border-[#9fef00]   md:h-[340px] h-[200px] w-[480px] flex-col p-8 border rounded-xl bg-[#051c25]">
            <h3 className="text-white">step 4</h3>
            <p className="text-white">some text</p>
            <img
              className="border rounded-xl md:w-[250px] md:h-[360px] w-[350px] h-[250px]"
              src=""
              alt="showcase1"
            />
          </div>
          <p className="text-white text-2xl p-2">dasdadadad</p>
          <p className="text-white p-2">new innovation</p>
        </div>
      </div>
    </div>
  );
}

export default Showcase;
