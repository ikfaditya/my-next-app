import { getServices } from "@/lib/api";
import TestimonialSlider from "@/components/TestimonialSlider";


import OtherIndustriesSlider from "@/components/OtherIndustriesSlider";

export default async function ServicesPage() {

  const services = await getServices();

  return (
    <section className="services">

      <div className="container">

        <h1>Our Services</h1>



        {services.map((service) => {

          const acf = service.acf;

          return (

            <div key={service.id} className="service-item">

              {/* Banner */}
              <h2>{acf.banner_title}</h2>
              <p>{acf.banner_text}</p>

              {/* Button */}
              {acf.banner_button && (
                <a href={acf.banner_button_url}>
                  {acf.banner_button}
                </a>
              )}

              {/* Short Code Group */}
              {acf.short_code && (

                <div className="service-shortcodes">

                  {acf.short_code.video_code && (
                    <div className="service-video">
                      {acf.short_code.video_code}
                    </div>
                  )}

                  {acf.short_code.testimonial_id && (
                    <div className="service-testimonial">
                      {acf.short_code.testimonial_id}
                    </div>
                  )}

                  {acf.short_code.Industries_id && (
                    <div className="service-industries">
                      {acf.short_code.Industries_id}
                    </div>
                  )}

                </div>

              )}


              {/* Listing Layout 1 */}

              {acf.layout_1_listing && (

                <ul className="service-list">

                  {acf.layout_1_listing.map((item, index) => (

                    <li key={index}>

                      {item.list_icon && (
                        <img src={item.list_icon} alt={item.list_title} />
                      )}

                      <h4>{item.list_title}</h4>

                      <p>{item.list_content}</p>

                    </li>

                  ))}

                </ul>

              )}
              

              {acf.short_code?.testimonial_id && (

                <TestimonialSlider
                  testimonialId={acf.short_code.testimonial_id}
                />

              )}
              
              {/* Listing Layout 1 */}

              {acf.short_code?.Industries_id && (

                <OtherIndustriesSlider 
                  serviceName={acf.short_code?.Industries_id} 
                />

              )}


              {/* Listing Layout 2 */}

              {acf.layout_2_listing && (

                <ul className="service-list">

                  {acf.layout_2_listing.map((item, index) => (

                    <li key={index}>

                      {item.list_icon && (
                        <img src={item.list_icon} alt={item.list_title} />
                      )}

                      <h4>{item.list_title}</h4>

                      <p>{item.list_content}</p>

                    </li>

                  ))}

                </ul>

              )}


              {/* FAQ */}
              {acf.faq_content && (
                <section className="faq-section">

                  <div className="container">

                    <h2>{acf.faq_title}</h2>

                    <ul>

                      {acf.faq_content.map((item, i) => (

                        <li key={i}>

                          <h4>{item.list_title}</h4>

                          <p>{item.list_content}</p>

                        </li>

                      ))}

                    </ul>

                  </div>

                </section>
              )}

            </div>

          );

        })}

      </div>

    </section>
  );
}