import { useState } from 'react';
import {
  BsArrowLeftCircleFill,
  BsArrowRightCircleFill,
  BsDot,
} from 'react-icons/bs';

export default function Carousel({ data }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  function handlePrevSlide() {
    setCurrentSlide((cur) => (cur === 0 ? data.length - 1 : cur - 1));
  }

  function handleNextSlide() {
    setCurrentSlide((cur) => (cur === data.length - 1 ? 0 : cur + 1));
  }

  return (
    <div className="relative flex h-[400px] w-[600px] items-center shadow-lg">
      {data.map((item, idx) => (
        <img
          src={item}
          alt={item}
          key={idx}
          className={
            idx === currentSlide ? 'h-full w-full rounded-md' : 'hidden'
          }
        />
      ))}

      <button onClick={handlePrevSlide}>
        <BsArrowLeftCircleFill className="absolute left-4 text-3xl text-white drop-shadow-lg" />
      </button>

      <button onClick={handleNextSlide}>
        <BsArrowRightCircleFill className="absolute right-4 text-3xl text-white drop-shadow-lg" />
      </button>

      <span className="absolute bottom-4 flex w-full items-center justify-center text-3xl text-white">
        {data.map((_, idx) => (
          <button key={idx} onClick={() => setCurrentSlide(idx)}>
            <BsDot
              className={
                idx === currentSlide ? '' : 'text-gray-400 drop-shadow-lg'
              }
            />
          </button>
        ))}
      </span>
    </div>
  );
}
