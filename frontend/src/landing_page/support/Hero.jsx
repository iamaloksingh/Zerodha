import React from "react";


function Hero() {
  return (
    <section id="supportHero">
      <div id="supportWrapper">
        <h4>Support Portal</h4>
        <a className="text-decoration-none"  href="">Track Tickets</a>
      </div>

      <div className="container hero-container">
        <div className="row">
          <div className="col-lg-7">
            <h1>
              Search for an answer or browse help topics
              <br />
              to create a ticket
            </h1>

            <input
              type="text"
              placeholder="Eg: how do I activate F&O, why is my order getting rejected..."
            />

            <div className="quick-links">
              <a className="text-decoration-none"  href="">Track account opening</a>
              <a className="text-decoration-none"   href="">Track segment activation</a>
              <a className="text-decoration-none"  href="">Intraday margins</a>
              <a className="text-decoration-none"  href="">Kite user manual</a>
            </div>
          </div>

          <div className="col-lg-5 featured">
            <h2>Featured</h2>

            <ol>
              <li>
                <a className="text-decoration-none"  href="">
                  Current Takeovers and Delisting – January 2024
                </a>
              </li>

              <li>
                <a className="text-decoration-none"  href="">
                  Latest Intraday leverages – MIS & CO
                </a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;