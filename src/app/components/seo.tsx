"use client";
import { Container, Row, Col, Accordion, useAccordionButton, AccordionContext } from "react-bootstrap";
import Image from "next/image";
import { useContext, ReactNode, JSX } from "react";
import { FiArrowDown, FiArrowRight, FiArrowUp } from "react-icons/fi"; // <-- Import both icons

interface CustomToggleProps {
  children: ReactNode;
  eventKey: string;
}

function CustomToggle({ children, eventKey }: CustomToggleProps) {
  const { activeEventKey } = useContext(AccordionContext);
  const isOpen = activeEventKey === eventKey;
  const handleClick = useAccordionButton(eventKey);

  return (
       <div
      onClick={handleClick}
      style={{
        display: "flex",
        justifyContent: "space-between", // keep arrow on the far right
        alignItems: "center",
        cursor: "pointer",
        fontWeight: 500,
        fontSize: "1rem",
        padding: "15px 20px",
        backgroundColor: "#1a1d36",
        color: "#fff",
        borderBottom: "1px solid #2a2d48",
        transition: "all 0.3s ease",
      }}
    >
      {children}
      {isOpen ? <FiArrowDown style={{ fontSize: "20px" }} /> : <FiArrowRight style={{ fontSize: "20px" }} />}
    </div>
  );
}
  

export default function SeoSection(): JSX.Element {
  return (
    <section style={{ backgroundColor: "#000A1F", padding: "80px 0" }}>
      <Container>
        <Row className="align-items-center">
          {/* Left Column */}
          <Col lg={6} md={12}>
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
                SEO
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
                Manage Business SEO Optimization Easily
              </h1>
            </div>

            <p style={{ marginTop: 20, maxWidth: 500, color: "#b0b0b0" }}>
              Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam
              molestiae consequatur velillum
            </p>

            <Accordion defaultActiveKey="1" flush>
              <Accordion.Item eventKey="0" style={{ backgroundColor: "#1a1d36", marginBottom: 10 }}>
                <CustomToggle eventKey="0">Why SEO Growth Business Strategy ?</CustomToggle>
                <Accordion.Body style={{ backgroundColor: "#1a1d36", color: "#b0b0b0" }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="1" style={{ backgroundColor: "#1a1d36", marginBottom: 10 }}>
                <CustomToggle eventKey="1">How We Help Your Projects ?</CustomToggle>
                <Accordion.Body style={{ backgroundColor: "#1a1d36", color: "#b0b0b0" }}>
                  On the other hand denounce with righteous indignation and dislike men
                  who are so beguiled and demoralized by the charms of pleasure of the
                  moment blinded.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2" style={{ backgroundColor: "#1a1d36", marginBottom: 10 }}>
                <CustomToggle eventKey="2">Why SEO Growth Business Strategy ?</CustomToggle>
                <Accordion.Body style={{ backgroundColor: "#1a1d36", color: "#b0b0b0" }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Col>

          {/* Right Column */}
          <Col lg={6} md={12} className="text-center mt-4 mt-lg-0">
            <Image src="/faq.png" alt="SEO Illustration" width={500} height={500} />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
