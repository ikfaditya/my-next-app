"use client";

import { useEffect, useState } from "react";
import Swiper from "swiper";
import "swiper/css";
import "swiper/css/navigation";

export default function OtherIndustriesSlider({ serviceName }) {

  const [industries, setIndustries] = useState([]);

  useEffect(() => {

    async function loadIndustries() {

      const slug = serviceName
        .toLowerCase()
        .replace(/\s+/g, "-");

      const res = await fetch(
        `https://development.ikf.in/ikf/wp-json/wp/v2/cb_industries?industries_service=${slug}&_embed`
      );

      const data = await res.json();
      setIndustries(data);

      setTimeout(() => {

        new Swiper(".other_service_slider_wrap", {
          loop: true,
          slidesPerView: 4,
          spaceBetween: 30,

          navigation: {
            nextEl: ".other_service_slider_btn.swiper-button-next",
            prevEl: ".other_service_slider_btn.swiper-button-prev",
          },

          breakpoints: {
            1920: { slidesPerView: 4 },
            1024: { slidesPerView: 4 },
            768: { slidesPerView: 3 },
            320: { slidesPerView: 1 }
          }

        });

      }, 300);

    }

    loadIndustries();

  }, [serviceName]);

  return (

    <div className="other_service_slider">

      <div className="swiper other_service_slider_wrap">

        <div className="swiper-wrapper">

          {industries.map((item, index) => {

            const img =
              item._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

            return (

              <div className="swiper-slide" key={index}>

                <div className="other_service_slider_box">

                  <a href={`/industries/${item.slug}`}>

                    <div className="other_service_slider_img">

                      <img
                        src={img || "/other-dummy.png"}
                        alt={item.title.rendered}
                      />

                    </div>

                    <div
                      className="other_service_slider_name"
                      dangerouslySetInnerHTML={{
                        __html: item.title.rendered,
                      }}
                    />

                  </a>

                </div>

              </div>

            );

          })}

        </div>

        <div className="other_service_slider_btn swiper-button-prev"></div>
        <div className="other_service_slider_btn swiper-button-next"></div>

      </div>

    </div>

  );

}