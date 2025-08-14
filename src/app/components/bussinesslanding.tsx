"use client";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";

export default function BussinessLanding() {
  return (
    <Container
      className="py-5"
      style={{
        backgroundColor: "##000A1F",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Row className="align-items-center py-5">
        <Col md={6} style={{ position: "relative" }}>
          <span
            style={{
              position: "absolute",
              top: "-10%",
              left: "166px",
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
            WHO
          </span>

          <div style={{ position: "relative", zIndex: 1 }}>
            <Image src="/pseudo.png" alt="ne" width={84} height={10} />
            <h1
              className="fw-bold"
              style={{
                color: "#fff",
              }}
            >
              We're Awards Winning <br /> Modern Business Solutions Agency
            </h1>
            <p className="mt-3 text-secondary">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium totam rem aperiam eaque epsa
              quae ab illo inventore veritatis architecto beatae
            </p>

            <div className="mt-4 d-flex gap-3 flex-wrap">
              <span
                style={{ borderRadius: "5px" }}
                className="px-3 py-1 bg-dark"
              >
                <Image
                  src="/check.png"
                  alt="ne"
                  width={25}
                  height={20}
                  style={{ marginRight: "8px" }}
                />
                Get Started
              </span>
              <span
                style={{ borderRadius: "5px" }}
                className="px-3 py-1 bg-dark"
              >
                <Image
                  src="/check.png"
                  alt="ne"
                  width={25}
                  height={20}
                  style={{ marginRight: "8px" }}
                />
                Our Services
              </span>
              <span
                style={{ borderRadius: "5px" }}
                className="px-3 py-1 bg-dark"
              >
                <Image
                  src="/check.png"
                  alt="ne"
                  width={25}
                  height={20}
                  style={{ marginRight: "8px" }}
                />
                UI/UX Design
              </span>
            </div>

            <div className="mt-4 d-flex gap-2 flex-wrap">
              <span
                style={{ borderRadius: "5px" }}
                className="px-3 py-1 bg-dark"
              >
                <Image
                  src="/check.png"
                  alt="ne"
                  width={25}
                  height={20}
                  style={{ marginRight: "8px" }}
                />
                Marketing
              </span>
              <span
                style={{ borderRadius: "5px" }}
                className="px-3 py-1 bg-dark"
              >
                <Image
                  src="/check.png"
                  alt="ne"
                  width={25}
                  height={20}
                  style={{ marginRight: "8px" }}
                />
                Branding
              </span>
            </div>
          </div>
        </Col>

        <Col md={6} className="text-center">
          <Image src="/about-1.png" alt="ne" width={540} height={515} />
        </Col>
      </Row>
    </Container>
  );
}
