import { useEffect, useState } from "react";
import banner1 from "../assets/images/ad1.avif";
import banner2 from "../assets/images/ad2.avif";
import banner3 from "../assets/images/ad3.avif";
import banner4 from "../assets/images/ad4.avif";

function Slider() {
  const [current, setCurrent] = useState(0);

  const banners = [banner1, banner2, banner3, banner4];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === banners.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-4">

        <div className="relative overflow-hidden rounded-lg">
          <img
            src={banners[current]}
            alt="Banner"
            className="w-full h-[180px] sm:h-[250px] md:h-[350px] object-cover"
          />

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {banners.map((_, index) => (
              <span
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 w-2 rounded-full cursor-pointer ${
                  current === index
                    ? "bg-orange-500"
                    : "bg-white"
                }`}
              ></span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Slider;
