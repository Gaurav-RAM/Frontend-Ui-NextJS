"use client";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#000A1F",
        color: "white",
        padding: "0px 0 20px 0",
      }}
    >
      <Container>
        <Row className="mb-5">
          <Col md={3}>
            <Image
              src="/logo.png"
              alt="Logo"
              width={125}
              height={49}
              priority
            />
            <p style={{ marginTop: "42px" }}>Follow</p>
            <div style={{ display: "flex", gap: "10px" }}>
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map(
                (Icon, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: "35px",
                      height: "35px",
                      border: "1px solid white",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <Icon size={14} />
                  </div>
                )
              )}
            </div>
          </Col>

          <Col md={3}>
            <h6 style={{ fontWeight: "bold", marginBottom: "20px" }}>
              Services
            </h6>
            <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
              <li>Product Design</li>
              <li>Business Consulting</li>
              <li>Customer Service</li>
              <li>Brand Identity</li>
              <li>SEO Optimization</li>
            </ul>
          </Col>

          <Col md={3}>
            <h6 style={{ fontWeight: "bold", marginBottom: "20px" }}>
              Contact
            </h6>
            <p style={{ margin: 0 }}>
              785 Main Street, 2nd Block
              <br />
              Melbourne, Australia
            </p>
            <p style={{ margin: "8px 0" }}>support@gmail.com</p>
            <p style={{ margin: 0 }}>+000 (123) 456 88</p>
          </Col>

          <Col md={3}>
            <h6 style={{ fontWeight: "bold", marginBottom: "10px" }}>
              Newsletter
            </h6>
            <p style={{ fontWeight: "bold", fontSize: "15px" }}>
              Get Every Single Update to Join Our Newsletter
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                borderBottom: "1px solid white",
                paddingBottom: "5px",
                marginTop: "10px",
              }}
            >
              <span style={{ marginRight: "10px" }}>📧</span>
              <input
                type="email"
                placeholder="Email Address"
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "white",
                  flex: 1,
                }}
              />
              <span style={{ marginLeft: "10px", cursor: "pointer" }}>
                Sing Up »
              </span>
            </div>
          </Col>
        </Row>

        <Row
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "15px",
            fontSize: "12px",
            color: "#ccc",
          }}
        >
          <Col md={6}>Copy© 2023 Atsu. All Rights Reserved</Col>
          <Col
            md={6}
            style={{
              textAlign: "right",
              display: "flex",
              justifyContent: "flex-end",
              gap: "20px",
            }}
          >
            <span>Setting & Privacy</span>
            <span>Faqs</span>
            <span>Contact</span>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
