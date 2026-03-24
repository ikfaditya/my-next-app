"use client";

import { useEffect, useState } from "react";
import Swiper from "swiper";
import "swiper/css";
import "swiper/css/navigation";

export default function TestimonialSlider({ testimonialId }) {

  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {

    async function loadTestimonials() {

      const res = await fetch(
        `https://development.ikf.in/ikf/wp-json/wp/v2/cb_testimonialpost?testimonial_category=${testimonialId}&_embed`
      );

      const data = await res.json();
      setTestimonials(data);

      setTimeout(() => {

        new Swiper(".ppc_client_testimonial_wrap", {
          loop: true,
          slidesPerView: 1,
          spaceBetween: 20,
          autoplay: {
            delay: 3000,
            disableOnInteraction: false,
          },
          speed: 1500,
          navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          },
        });

      }, 300);

    }

    loadTestimonials();

  }, [testimonialId]);

  return (

    <div className="ppc_client_testimonial">

      <div className="swiper ppc_client_testimonial_wrap">

        <div className="swiper-wrapper">

          {testimonials.map((item, index) => {

            const img =
              item._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

            return (

              <div className="swiper-slide" key={index}>

                <div className="ppc_client_testimonial_box">

                  <div
                    className="ppc_client_testimonial_para"
                    dangerouslySetInnerHTML={{
                      __html: item.content.rendered,
                    }}
                  />

                  <div className="ppc_client_testimonial_img">

                    <div className="client_img">

                      {img && (
                        <img src={img} alt={item.title.rendered} />
                      )}

                    </div>

                    <div className="client_name">

                      <h3
                        dangerouslySetInnerHTML={{
                          __html: item.title.rendered,
                        }}
                      />

                    </div>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

        <div className="ppc_client_btn swiper-button-prev"></div>
        <div className="ppc_client_btn swiper-button-next"></div>

      </div>

    </div>

  );

}