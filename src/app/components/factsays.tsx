"use client";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

export default function FactSays() {
  const achievements = [
    { number: "150+", label: "Project Completed", icon: "/feature.png" },
    { number: "250+", label: "Satisfied Clients", icon: "/feature2.png" },
    { number: "50+", label: "Expert Teams", icon: "/feature3.png" },
  ];

  const testimonials = [
    {
      name: "Richard S. Brooks",
      role: "CEO & Founder",
      text: "Sed ut perspiciatis unde natus error sit voluptatem accusantium laudant totam aperiam eaque ab illo beatae vitae.",
      icon: "/span.icon.png",
      chatIcon: "/icon-chat.png",
    },
    {
      name: "Garn G. Bernhardt",
      role: "COO & Founder",
      text: "Sed ut perspiciatis unde natus error sit voluptatem accusantium laudant totam aperiam eaque ab illo beatae vitae.",
      icon: "/span.icon.png",
      chatIcon: "/icon-chat.png",
    },
    {
      name: "Alex Johnson",
      role: "CTO",
      text: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
      icon: "/span.icon.png",
      chatIcon: "/icon-chat.png",
    },
  ];

  return (
    <div style={{ backgroundColor: "#000A1F" }}>
      <Container style={{ textAlign: "center", padding: "50px 0" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ position: "relative", padding: "60px 0" }}>
            <span
              style={{
                position: "absolute",
                left: "32%",
                transform: "translateX(-50%)",
                fontSize: "138px",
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
                top: "33px",
              }}
            >
              FACT
            </span>

            <h3
              style={{
                marginBottom: "40px",
                position: "relative",
                zIndex: 1,
                color: "#fff",
                fontWeight: 600,
                fontSize: "42px",
                letterSpacing: "0.42px",
                lineHeight: "1.3",
                textAlign: "left",
              }}
            >
              <Image src="/pseudo.png" alt="ne" width={84} height={10} />
              <br />
              Let’s See Our Company <br />
              Achievement
            </h3>
            <p
              style={{
                maxWidth: "600px",
                margin: "auto",
                color: "#ccc",
                textAlign: "left",
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <Image
            src="/icon.png"
            alt="Inner Icon"
            width={70}
            height={70}
            style={{ borderRadius: "8px" }}
          />
        </div>

        <Row
          style={{ marginTop: "50px", gap: "45px" }}
          className="g-4 justify-content-center"
        >
          {achievements.map((item, i) => (
            <Col md={3} key={i}>
              <Card
                style={{
                  background: "#1a1c3d",
                  border: "none",
                  color: "#fff",
                  transform: "rotate(-2deg)",
                  textAlign: "center",
                  padding: "20px",
                  alignItems: "center",
                  width: "307px",
                  height: "289px",
                  justifyContent: "center",
                }}
              >
                <Image
                  src={item.icon}
                  alt="Inner Icon"
                  width={70}
                  height={70}
                  style={{ borderRadius: "8px" }}
                />
                <h3 style={{ fontWeight: "bold", color: "#fff" }}>
                  {item.number}
                </h3>
                <p style={{ margin: 0, color: "#ccc" }}>{item.label}</p>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <Container
        style={{
          textAlign: "center",
          paddingBottom: "80px",
          paddingTop: "80px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "66%",
            left: "-145px",
            transform: "translateY(-50%)",
            zIndex: 0,
          }}
        >
          <Image src="/bgleft.png" alt="Left Shape" width={346} height={900} />
        </div>
        <div
          style={{
            position: "absolute",
            top: "63%",
            right: "-183px",
            transform: "translateY(-50%)",
            zIndex: 0,
          }}
        >
          <Image
            src="/bgright.png"
            alt="Right Shape"
            width={346}
            height={900}
          />
        </div>

        <div
          style={{
            position: "relative",
            textAlign: "center",
            padding: "60px 0",
          }}
        >
          <span
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              fontSize: "138px",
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
              top: "-20px",
            }}
          >
            SAY'S
          </span>
          <Image src="/pseudo.png" alt="ne" width={84} height={10} />
          <br />
          <h3
            style={{
              marginBottom: "40px",
              position: "relative",
              zIndex: 1,
              color: "#fff",
              fontWeight: 600,
              fontSize: "42px",
              letterSpacing: "0.42px",
              lineHeight: "1.3",
            }}
          >
            People’s Say About Our
            <br />
            Support & Services
          </h3>
        </div>

        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={30}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
          }}
          style={{
            paddingBottom: "50px",
            position: "relative",
            zIndex: 1,
          }}
        >
          {testimonials.map((person, i) => (
            <SwiperSlide key={i}>
              <div
                style={{
                  background: "#2A2438",
                  borderRadius: "8px",
                  maxWidth: "555px",
                  height: "406px",
                  padding: "75px",
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0px 5px 15px 0px #0000001A",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <Image
                    src={person.icon}
                    alt="Inner Icon"
                    width={70}
                    height={70}
                    style={{ borderRadius: "8px" }}
                  />
                  <p
                    style={{
                      color: "#b5b5b5",
                      fontSize: "16px",
                      marginTop: "20px",
                      textAlign: "left",
                    }}
                  >
                    {person.text}
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <h5
                      style={{ color: "#fff", fontWeight: "bold", margin: 0 }}
                    >
                      {person.name}
                    </h5>
                    <p
                      style={{ color: "#b5b5b5", margin: 0, fontSize: "14px" }}
                    >
                      {person.role}
                    </p>
                  </div>
                  <Image
                    src={person.chatIcon}
                    alt="Chat Icon"
                    width={50}
                    height={50}
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
      <Container className="mb-5">
        <Row className="align-items-center">
          <Col md={6} className="text-center">
            <Image src="/Home5.png" alt="Contact" width={300} height={300} />
          </Col>
          <Col md={6}>
            <div style={{ position: "relative", display: "inline-block" }}>
              <span
                style={{
                  position: "absolute",
                  top: "-40px",
                  left: "0",
                  fontSize: "6rem",
                  fontWeight: "bold",
                  color: "white",
                  opacity: 0.05,
                  zIndex: 0,
                  pointerEvents: "none",
                  lineHeight: 1,
                }}
              >
                CALL
              </span>
              <Image src="/pseudo.png" alt="ne" width={84} height={10} />
              <h1
                style={{
                  fontSize: "3rem",
                  fontWeight: "bold",
                  lineHeight: 1.2,
                  color: "#fff",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                Ready to Work Together In New Projects?
              </h1>
            </div>
            <Form>
              <Form.Group className="mb-3">
                <Form.Control type="text" placeholder="Your Name" />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control type="email" placeholder="Your Email" />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Your Message"
                />
              </Form.Group>
              <Button
                style={{
                  background:
                    "linear-gradient(270deg, #186EF2 0%, #6D18EF 100%)",
                }}
                type="submit"
              >
                Send Message
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
