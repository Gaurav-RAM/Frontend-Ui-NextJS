import React from 'react'

export default function Hero(){
  return (
     <section className="hero-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1 className="hero-title">
              We Provide  <i className="fas fa-lightbulb lightbulb"></i> <br/>
              Smart Business <br />
              Solutions 
            </h1>
            <p className="hero-subtext">
              Grow your Business With Us Best Business Solutions
            </p>
          </div>

          {/* Right Side Image */}
          <div className="col-md-6 text-center">
            <img
              src="/heroboy.png"
              alt="VR Man"
              className="hero-img"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
