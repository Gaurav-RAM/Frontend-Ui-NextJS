"use client";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";

export default function ServicesSection() {
  const features = [
    { title: "Graphics Design", icon: "/service-icon-1.png"},
    { title: "Ideation & Evaluation", icon: "/service-icon-2.png"},
    { title: "Brand Identity", icon: "/service-icon-3.png"},
    { title: "Custome Service", icon: "/service-icon-4.png"},
    // { title: "Web Strategy", icon: "/service-icon-5.png"}
  ];

  return (
    <section className="py-5  text-light" 
    style={{
      backgroundColor: "#000A1F"
    }}
    >
      <Container>
         <h1
                style={{
                  position: "absolute",
                  left: "47%",
                  transform: "translateX(-50%)",
                  fontSize: "97px",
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
                SERVICE
              </h1>
        
              <div style={{ position: "relative", zIndex: 1, textAlign: "center", paddingBottom: "30px" }}>
                <div>
                  <Image src="/pseudo.png" alt="ne" width={84} height={10} />
                </div>
                <h3
                  style={{
                    color: "#fff",
                    fontWeight: "700",
                    fontSize: "2rem",
                    maxWidth: "600px",
                    margin: "0 auto",
                    position: "relative",
                    display: "inline-block",
                    lineHeight: "1.3",
                  }}
                >
                 Great Features To Do Your Business
                </h3>
              </div>
        <h4 className="text-center mb-5">Growth & Development</h4>
        <Row className="align-items-center">
          <Col md={6} className="text-center">
            <Image
              src="/bgIcon.png"
              alt="chart"
              width={350}
              height={350}
              className="img-fluid"
            />
          </Col>

          <Col md={6} className="position-relative">
            <div className="feature-list">
              {features.map((feature, index) => (
                <div
                style={{fontSize:"16px",
                  width:"470px"
                }}
                  key={index}
                  className={`feature-box mb-4 ${index % 2 !== 0 ? "offset" : ""}`}
                >
                  <div className="d-flex align-items-center">
                    <Image
                      src={feature.icon}
                      alt={feature.title}
                      width={40}
                      height={40}
                      className="me-3"
                    />
                    <div>
                      <h5 className="mb-1">{feature.title}</h5>
                      <p className="mb-0 small">
                        Sed perspiciatis unde omnis natus error voluptatem
                      </p>
                    </div>
                  </div>
                  <div className="arrow-icon">&rarr;</div>
                </div>
              ))}
            </div>
             
          </Col>
            <div
                  className="feature-box mb-4"
                  style={{width:"470px"
                    ,marginLeft: "251px"}}
                >
                  <div className="d-flex align-items-center">
                    <Image
                      src="/service-icon-5.png"
                      alt="Web Strategy"
                      width={40}
                      height={40}
                      className="me-3"
                    />
                    <div>
                      <h5 className="mb-1">Web Strategy</h5>
                      <p className="mb-0 small">
                        Sed perspiciatis unde omnis natus error voluptatem
                      </p>
                    </div>
                  </div>
                  <div className="arrow-icon">&rarr;</div>
                </div>
        </Row>
      </Container>
    </section>
  );
}
