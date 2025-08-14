"use client";
import { Container, Row, Col } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import Image from "next/image";

export default function BrandSection() {
  const brands = [
    { src: "/one.png", alt: "one" },
    { src: "/two.png", alt: "Raz Ammwal" },
    { src: "/three.png", alt: "Rosegal" },
    { src: "/for.png", alt: "Eyab" },
    { src: "/five.png", alt: "Council of Health Insurance" },
    { src: "/five.png", alt: "Council of Health Insurance" },
    { src: "/five.png", alt: "Council of Health Insurance" },
  ];

  return (
    <section
      style={{ backgroundColor: "#0A1128", color: "white" }}
      className="py-5 bg_img"
    >
      <Container style={{ paddingTop: "146px" }}>
        <Row className="text-center text-md-start mb-4 align-items-center">
          <Col md={6} className="position-relative">
            <span
              style={{
                position: "absolute",
                top: "-39%",
                left: "31%",
                transform: "translateX(-50%)",
                fontSize: "clamp(40px, 8vw, 97px)",
                fontWeight: "900",
                color: "transparent",
                WebkitTextStroke: "1px #19233D",
                textTransform: "uppercase",
                userSelect: "none",
                zIndex: 0,
                letterSpacing: "0.15em",
                margin: 0,
                pointerEvents: "none",
                whiteSpace: "nowrap",
              }}
            >
              BRAND
            </span>
            <Image src="/pseudo.png" alt="ne" width={84} height={10} />
            <h2
              className="fw-bold new_h"
              style={{
                position: "relative",
                zIndex: 1,
                margin: 0,
                color: "#fff",
              }}
            >
              We’ve More Than 254+ Global Partners
            </h2>
          </Col>

          <Col md={6}>
            <p
              className="text-secondary mt-3"
              style={{
                maxWidth: "463px",
                fontSize: "16px",
                lineHeight: "32px",
              }}
            >
              Sed ut perspiciatis unde omnis natus error voluptatem doloremque
              laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
              veritatis, quasi architecto beatae vitae.
            </p>
          </Col>
        </Row>

        <hr className="custom-hr" />

        <Row>
          <Col>
            <div className="position-relative">
              <Swiper
                modules={[Autoplay, Navigation]}
                loop={true}
                spaceBetween={20}
                autoplay={{
                  delay: 1500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                navigation={{
                  nextEl: ".custom-swiper-next",
                  prevEl: ".custom-swiper-prev",
                }}
                breakpoints={{
                  320: { slidesPerView: 2, spaceBetween: 10 },
                  480: { slidesPerView: 3, spaceBetween: 15 },
                  768: { slidesPerView: 4, spaceBetween: 20 },
                  1024: { slidesPerView: 5, spaceBetween: 20 },
                }}
              >
                {brands.map((brand, index) => (
                  <SwiperSlide key={index}>
                    <div className="d-flex justify-content-center">
                      <Image
                        src={brand.src}
                        alt={brand.alt}
                        width={100}
                        height={60}
                        className="img-fluid"
                        style={{
                          filter: "grayscale(100%)",
                          transition: "0.3s",
                        }}
                        onMouseOver={(e) =>
                          (e.currentTarget.style.filter = "grayscale(0%)")
                        }
                        onMouseOut={(e) =>
                          (e.currentTarget.style.filter = "grayscale(100%)")
                        }
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Navigation arrows */}
              <div
                className="custom-swiper-prev"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "-25px",
                  transform: "translateY(-50%)",
                  zIndex: 10,
                  cursor: "pointer",
                }}
              >
                <Image src="/Buttonleft.png" alt="Prev" width={30} height={30} />
              </div>

              <div
                className="custom-swiper-next"
                style={{
                  position: "absolute",
                  top: "50%",
                  right: "-25px",
                  transform: "translateY(-50%)",
                  zIndex: 10,
                  cursor: "pointer",
                }}
              >
                <Image
                  src="/Buttonright.png"
                  alt="Next"
                  width={30}
                  height={30}
                />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
