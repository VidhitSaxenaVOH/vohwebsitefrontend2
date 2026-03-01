import React, { useState, useEffect } from 'react';
// import { GrLinkPrevious, GrLinkNext } from 'react-icons/gr';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import Link from 'next/link'
import Image from 'next/image'

function ImageViewer({ image, data }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const initialIndex = data.findIndex((item) => item.image === image);
    setCurrentIndex(initialIndex >= 0 ? initialIndex : 0);
  }, [image, data]);

  const handlePrevClick = () => {
    setCurrentIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : data.length - 1));
  };

  const handleNextClick = () => {
    setCurrentIndex((prevIndex) => (prevIndex < data.length - 1 ? prevIndex + 1 : 0));
  };

  return (
    <div className="relative h-full overflow-hidden py-10">
      <button
        className="absolute top-1/2 left-2 transform -translate-y-1/2 focus:outline-none rounded-full bg-blue-500 p-5 text-white hover:bg-blue-600"
        onClick={handlePrevClick}
      >
        <ArrowBackIosIcon />
      </button>
      <Link href="" target="_blank" className="w-full h-full">
        <Image
          className="w-full h-full object-contain"
          src={data[currentIndex].image}
          alt=""
        />
      </Link>
      {/* <div className="w-full h-full">
        <img
          className="w-full h-full object-contain"
          src={data[currentIndex].image}
          alt=""
        />
      </div> */}
      <button
        className="absolute top-1/2 right-2 transform -translate-y-1/2 focus:outline-none rounded-full bg-blue-500 p-5 text-white hover:bg-blue-600"
        onClick={handleNextClick}
      >
        <ArrowForwardIosIcon />
      </button>
    </div>
  );
}

export default ImageViewer;
