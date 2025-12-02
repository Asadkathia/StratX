"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Slider from "react-slick";
import Link from "next/link";
import "slick-carousel/slick/slick.css";
import { DownArrow } from "../../svg";
import { SlickNextArrow, SlickPrevArrow } from "../../slick-arrow";
import { supabase } from "@/utils/supabaseClient";

// Type
type Slide = {
  id: number;
  bg: string;
  thumb: string;
  subtitle: string;
  year: string;
  title: string;
};

// Slider settings
const slider_setting_one = {
  slidesToShow: 1,
  slidesToScroll: 1,
  fade: true,
  speed: 1000,
  nextArrow: <SlickNextArrow />,
  prevArrow: <SlickPrevArrow />,
};

const slider_setting_two = {
  slidesToShow: 4,
  slidesToScroll: 1,
  dots: false,
  arrows: true,
  focusOnSelect: true,
  centerPadding: "0",
  speed: 600,
  nextArrow: <SlickNextArrow />,
  prevArrow: <SlickPrevArrow />,
};

const TypedSlider = Slider as React.ComponentType<any>;

export default function PortfolioSliderHomeTen() {
  const [slider1, setSlider1] = useState<any>(null);
  const [slider2, setSlider2] = useState<any>(null);
  const [sliderIndex, setSliderIndex] = useState<number>(1);
  const [sliderData, setSliderData] = useState<Slide[]>([]);

  // Fetch Supabase data
  useEffect(() => {
    const fetchSlides = async () => {
      const { data, error } = await supabase
        .from("portfolio_slides")
        .select("*")
        .order("id", { ascending: true });

      if (error) {
        console.error("Supabase error:", error.message);
        return;
      }

      setSliderData(data || []);
    };

    fetchSlides();
  }, []);

  if (!sliderData.length) return null;

  return (
    <div className="tp-portfolio-11-area fix">
      <div className="tp-portfolio-11-slider-wrap p-relative">
        
        {/* MAIN SLIDER */}
        <TypedSlider
          {...slider_setting_one}
          asNavFor={slider2}
          ref={(slider: any) => setSlider1(slider)}
          className="tp-portfolio-11-slider-active"
        >
          {sliderData.map((item) => (
            <div key={item.id}>
              <div
                className="tp-portfolio-11-slider-bg pt-170 pb-150 d-flex align-items-end"
                style={{ backgroundImage: `url(${item.bg})` }}
              >
                <div className="tp-portfolio-11-slider-content">
                  
                  <div className="tp-portfolio-11-slider-link">
                    <Link href="/home-12">
                      <DownArrow />
                    </Link>
                  </div>

                  <span className="tp-portfolio-11-slider-subtitle">
                    {item.year} <br /> {item.subtitle}
                  </span>

                  <h3 className="tp-portfolio-11-slider-title">
                    <Link
                      href="/home-12"
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    />
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </TypedSlider>

        <div className="dddd"></div>

        {/* THUMB SLIDER */}
        <div className="tp-portfolio-11-slider-nav-wrap z-index-5">
          <div className="slides-numbers d-none d-lg-flex d-flex align-items-center">
            <div className="slider-line"></div>
            <span className="active">
              {sliderIndex < 10 ? `0${sliderIndex}` : sliderIndex}
            </span>
          </div>

          <TypedSlider
            {...slider_setting_two}
            asNavFor={slider1}
            ref={(slider: any) => setSlider2(slider)}
            afterChange={(index: number) => setSliderIndex(index + 1)}
            className="tp-portfolio-11-slider-nav-active d-none d-lg-block"
          >
            {sliderData.map((item) => (
              <div key={item.id} className="tp-portfolio-11-slider-nav-item p-relative">
                <div className="tp-portfolio-11-slider-nav-thumb">
                  <Image
                    src={item.thumb}
                    alt="thumb"
                    width={300}
                    height={400}
                  />
                </div>

                <div className="tp-portfolio-11-slider-nav-content-wrap">
                  <div className="tp-portfolio-11-slider-nav-content d-flex flex-column justify-content-between">
                    <div className="tp-portfolio-11-slider-nav-year">
                      <span>{item.year}</span>
                    </div>

                    <div className="tp-portfolio-11-slider-nav-tittle-box">
                      <span className="tp-portfolio-11-slider-nav-subtittle">
                        {item.subtitle}
                      </span>
                      <h4 className="tp-portfolio-11-slider-nav-tittle">
                        <Link href="/home-12">
                          {item.title.replace(/<br>/g, " ")}
                        </Link>
                      </h4>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </TypedSlider>
        </div>
      </div>
    </div>
  );
}
