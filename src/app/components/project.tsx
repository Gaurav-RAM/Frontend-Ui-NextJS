"use client";
import React from "react";
import { Container } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";

const projects = [
  { src: "/project1.png", category: "Marketing", title: "Tech Website Solution" },
  { src: "/project2.png", category: "Technology", title: "App Platform Integration" },
  { src: "/project3.png", category: "Software", title: "Software Tools Development" },
   { src: "/project1.png", category: "Marketing", title: "Tech Website Solution" },
  { src: "/project2.png", category: "Technology", title: "App Platform Integration" },
  { src: "/project3.png", category: "Software", title: "Software Tools Development" },
];

export default function Project() {
  return (
    <section
      className="py-5 position-relative"
      style={{ backgroundColor: "#000A1F" }}
    >
      <h1
        style={{
          position: "absolute",
          top: "10px",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "clamp(28px, 12vw, 97px)",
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
        PROJECTS
      </h1>
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          paddingBottom: "30px",
          paddingInline: "15px",
        }}
      >
        <Image src="/pseudo.png" alt="ne" width={84} height={10} />
        <h3
          style={{
            color: "#fff",
            fontWeight: "700",
            fontSize: "clamp(1.25rem, 2.5vw, 2rem)",
            maxWidth: "600px",
            margin: "0 auto",
            lineHeight: "1.3",
          }}
        >
          Checkout our Recently Completed Projects
        </h3>
      </div>

      <Container style={{ position: "relative", zIndex: 1 }}>
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          watchOverflow={true}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 15 },
            576: { slidesPerView: 2, spaceBetween: 20 },
            992: { slidesPerView: 2.9, spaceBetween: 30 },
          }}
          style={{ paddingBottom: "50px" }}
        >
          {projects.map(({ src, category, title }, i) => (
            <SwiperSlide key={i}>
              <div className="bg-dark text-white rounded overflow-hidden h-100">
                <div style={{ position: "relative" }}>
                  <Image
                    src={src}
                    alt={title}
                    width={400}
                    height={350}
                    style={{
                      objectFit: "cover",
                      width: "100%",
                      height: "auto",
                      maxHeight: "350px",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: "89px",
                      left: "20px",
                      backgroundColor: "#1F2937",
                      padding: "6px 10px",
                      borderRadius: "4px",
                      fontSize: "clamp(12px, 1.2vw, 16px)",
                      color: "#7C3AED",
                      fontWeight: "600",
                      maxWidth: "80%",
                    }}
                  >
                    {category}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: "10px",
                      left: "20px",
                      backgroundColor: "#1F2937",
                      padding: "10px 12px",
                      borderRadius: "4px",
                      fontWeight: "600",
                      fontSize: "clamp(16px, 2vw, 24px)",
                      maxWidth: "72%",
                    }}
                  >
                    {title}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>

     
    </section>
  );
}
