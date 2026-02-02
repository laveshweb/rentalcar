import React from 'react'
import BookNowButton from '../components/BookNowButton'
import { togglerBtns } from '../assets/assets'
import { useState } from 'react'
import ModelViewer from '../components/ModelViewer'

const CTASection = () => {
    const [activeIndex, setActiveIndex] = useState(0)
  return (
    <>
    {/* // Section Togglers */}
    <div className="w-full h-[200px] bg-zinc-950 flex overflow-x-auto custom-scroll lg:overflow-clip snap-x snap-mandatory">
        {
            togglerBtns.map((item, index) => (
                <div
                onClick={() => setActiveIndex(index)}
                key={index} className={`min-w-full center-item md:min-w-1/2 lg:min-w-1/4 h-full ${
                    activeIndex === index ? "bg-blue-200 text-zinc-700" : "bg-zinc-950 "
                } cursor-pointer hover:bg-zinc-800 transition-all duration-300 ease-out py-10 px-8 `}>
                    <div className="centered-row min-w-full gap-4 text-lg">
                    {/* icon */}
                    {item.icon}
                    {/* Text */}
                    <p className="leading-5 ">{item.name}</p>
                    </div>               
                     </div>
            ))
        }
        <div className="">  
            {/* Icon */}
            {/* Text */}
        </div>
    </div>
    {/* // CTA Section */}
    <section className="section-padding bg-gradient-to-b from-zinc-700/70 to-transparent py-32 relative overflow-hidden">
        {/* BG Image or 3D Scence */}
        <div className="absolute inset-0 bg-transparent overflow-hidden  border-b-amber-100 ">
            {/* 3D canvas Here */}
            <div className=" absolute block bg-transparent inset-0">
                {/* 3D Canvas components */}
                <ModelViewer/>
            </div>
            {/* Decor : Side Overlays */}
            <div className="absolute h-full w-20 md:w-40 lg:w-80 lg:pointer-events-none bg-gradient-to-r from-zinc-800 to-transparent "></div>
            <div className="absolute h-full w-20 md:w-40 lg:w-80 lg:pointer-events-none bg-gradient-to-r from-zinc-800 to-transparent"></div>

        </div>
        {/* Section Text Overlay */}
        <div className="max-w-6xl mx-auto relative z-10 flex justify-between pointer-events-none">
            {/* Text */}
            <div>
                <h2 className="heading-2 clash-display max-w-2xl pointer-events-none">
                    View closely your perfect ride in 3D
                </h2>
                <p className="text-gray-300 max-w-md pointer-events-none mb-5">
                    Browse our Extensie fleet in 3D, book with ease, and embark on your next unforgettable journey 
                </p>
                <BookNowButton type={4} />
            </div>
            {/* Discount Banner */}
            <div className="hidden lg:block w-50 h-40 bg-blue-400/80 text-zinc-200 p-6 px-8 ml-3">
                <div className="col">
                    <p className="heading-2 clash-display font-semibold">50%</p>
                    <p className="text-xl leading-tight clash-display ">For Everyone Brand Cars</p>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default CTASection