import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { Swiper, SwiperSlide } from "swiper/react";
import { Zoom, Navigation, Thumbs, FreeMode } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/free-mode";

import {
    faChevronLeft,
    faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

import { useState, useId } from "react";

export default function ImageGallery({ images = [], gallery = false }) {
    const [isEnd, setIsEnd] = useState({
        left: true,
        right: true,
    });

    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const rawId = useId().replace(/:/g, "");
    const prevClass = `custom-swiper-button-prev-${rawId}`;
    const nextClass = `custom-swiper-button-next-${rawId}`;

    return (
        <div className="w-full flex flex-col justify-center items-center">
            {images.length > 0 && (
                <>
                    <div className="w-full flex justify-center items-center relative">
                        {images.length > 1 && (
                            <button
                                type="button"
                                aria-label="Imaginea anterioara"
                                className={`absolute sm:static z-10 left-2 ${prevClass} cursor-pointer text-sm md:text-base px-3 py-2 rounded-lg bg-gray-100/90 hover:bg-gray-200 mx-1 sm:mx-3 shrink-0 shadow-sm ${
                                    isEnd.left ? "text-zinc-400" : "text-zinc-800"
                                }`}
                            >
                                <FontAwesomeIcon icon={faChevronLeft} />
                            </button>
                        )}
                        <Swiper
                            style={{
                                "--swiper-navigation-color": "#000",
                                "--swiper-pagination-color": "#000",
                            }}
                            thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                            modules={[FreeMode, Zoom, Navigation, Thumbs]}
                            spaceBetween={50}
                            slidesPerView={1}
                            navigation={images.length > 1 ? {
                                prevEl: `.${prevClass}`,
                                nextEl: `.${nextClass}`,
                            } : false}
                            onSlideChange={(swiper) => {
                                setIsEnd({
                                    left: swiper.isBeginning,
                                    right: swiper.isEnd,
                                });
                            }}
                            onInit={(swiper) => {
                                setIsEnd({
                                    left: swiper.isBeginning,
                                    right: swiper.isEnd,
                                });
                            }}
                            zoom={true}
                            className={
                                "w-full max-w-3xl aspect-square rounded-lg overflow-hidden"
                            }
                        >
                            {images.map((image, index) => {
                                return (
                                    <SwiperSlide
                                        key={index}
                                        className={
                                            "h-full w-full bg-gray-100 flex justify-center items-center"
                                        }
                                    >
                                        <div className="swiper-zoom-container h-full w-full flex justify-center items-center">
                                            <img
                                                src={image}
                                                alt={`Imagine raport ${index + 1}`}
                                                className={
                                                    "object-contain max-h-full max-w-full"
                                                }
                                            />
                                        </div>
                                    </SwiperSlide>
                                );
                            })}
                        </Swiper>
                        {images.length > 1 && (
                            <button
                                type="button"
                                aria-label="Imaginea urmatoare"
                                className={`absolute sm:static z-10 right-2 ${nextClass} cursor-pointer text-sm md:text-base px-3 py-2 rounded-lg bg-gray-100/90 hover:bg-gray-200 mx-1 sm:mx-3 shrink-0 shadow-sm ${
                                    isEnd.right ? "text-zinc-400" : "text-zinc-800"
                                }`}
                            >
                                <FontAwesomeIcon icon={faChevronRight} />
                            </button>
                        )}
                    </div>
                    {images.length > 1 && gallery && (
                        <Swiper
                            onSwiper={setThumbsSwiper}
                            spaceBetween={10}
                            freeMode={true}
                            watchSlidesProgress={true}
                            modules={[FreeMode, Navigation, Thumbs]}
                            centerInsufficientSlides={true}
                            slidesPerView="auto"
                            className={"w-full h-16 xs:h-20 sm:h-24 mt-4"}
                        >
                            {images.map((image, index) => {
                                return (
                                    <SwiperSlide
                                        key={index}
                                        className="h-full"
                                        style={{ width: "auto" }}
                                    >
                                        <div
                                            className={
                                                "h-full w-full flex justify-center items-center"
                                            }
                                        >
                                            <img
                                                src={image}
                                                alt={`Miniatura ${index + 1}`}
                                                className={
                                                    "object-cover h-full aspect-square border-4 border-transparent hover:border-blue-500 rounded-lg cursor-pointer"
                                                }
                                            />
                                        </div>
                                    </SwiperSlide>
                                );
                            })}
                        </Swiper>
                    )}
                </>
            )}
        </div>
    );
}