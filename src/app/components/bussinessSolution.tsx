"use client";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";

export default function BusinessSolutions() {
  const features = [
    {
      icon: "/feature-1.png",
      title: "Business Growth",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
    },
    {
      icon: "/feature-2.png",
      title: "User Research",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
    },
    {
      icon: "/feature-3.png",
      title: "Big Data Solution",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
    },
    {
      icon: "/feature-4.png",
      title: "Product Design",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
    },
  ];

  return (
    <section style={{ backgroundColor: "#000A1F", padding: "60px 0" }}>
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center">
            <Image
              src="/bussinessleft.png"
              alt="Business Solutions"
              width={500}
              height={500}
              priority
            />
          </Col>

          <Col md={6}>
            <div style={{ position: "relative", display: "inline-block" }}>
              <span
                style={{
                  position: "absolute",
                  top: "-22%",
                  left: "65%",
                  transform: "translateX(-50%)",
                  fontSize: "97px",
                  fontWeight: "900",
                  color: "transparent",
                  WebkitTextStroke: "1px #19233D",
                  textTransform: "uppercase",
                  userSelect: "none",
                  zIndex: 0,
                  letterSpacing: "0.15em",
                  pointerEvents: "none",
                  whiteSpace: "nowrap",
                }}
              >
                FEATURES
              </span>

              <div
                style={{ position: "relative", zIndex: 1, textAlign: "center" }}
              >
                <Image src="/pseudo.png" alt="ne" width={84} height={10} />
                <h2
                  style={{
                    color: "white",
                    fontWeight: "600",
                    marginTop: "10px",
                  }}
                  className="solu_t"
                >
                  Explore Our Professional <br />
                  Business Solutions
                </h2>
              </div>
            </div>

            <Row className="mt-4">
              {features.map((f, i) => (
                <Col xs={12} sm={6} className="mb-4" key={i}>
                  <div style={{ display: "flex", alignItems: "flex-start" }}>
                    <Image
                      src={f.icon}
                      alt={f.title}
                      width={40}
                      height={40}
                      style={{ marginRight: "12px" }}
                    />
                    <div>
                      <h5
                        className="right_t"
                        style={{ color: "white", marginBottom: "4px" }}
                      >
                        {f.title}
                      </h5>
                      <p
                        className="right_p"
                        style={{
                          color: "#9CA3AF",
                          fontSize: "14px",
                          margin: 0,
                        }}
                      >
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
