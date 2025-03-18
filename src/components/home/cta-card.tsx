import React from 'react';
import Image from 'next/image';

interface CTACardProps {
  title: string;
  description: string;
  button: string;
  link: string;
  image: string;
}
const CTACard = (props: CTACardProps) => {
  return (
    <div className="bg-[#031331] text-white py-5 px-5 rounded-xl relative w-96 h-56">
      <h1 className="font-bold text-2xl">{props.title}</h1>
      <p className="w-64 pt-2">{props.description}</p>
      <button className="absolute bottom-6 bg-white px-10 text-black py-2 rounded-xl">
        {props.button}
      </button>
      <Image
        src={props.image}
        alt="this is an icon"
        width={120}
        height={100}
        className="absolute bottom-0 right-0"
      />
    </div>
  );
};

export default CTACard;
