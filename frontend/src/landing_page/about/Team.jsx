import React from 'react'

function Team() {
  return (
     <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center">People</h1>
      </div>
      <div
  className="row p-3 text-muted "
  style={{ lineHeight: 1.8, fontSize: "1.2em" }}
>
  <div className="col-6 p-3 text-center">
    <img
      src="media/images/AlokSingh.jpeg"
      alt="Alok Singh"
      style={{ borderRadius:"100%", width: "45%", height:"72%" }}
    />

    <h4 className="mt-3 ">Alok Singh</h4>
    <h6>Software Engineer</h6>
  </div>
        <div className="col-6 p-3">
          <p>
            Alok bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
           He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>
            Playing basketball is his zen.
          </p>
          <p >Connect on <a style={{textDecoration:"none"}}href="">Homepage</a>
          / <a style={{textDecoration:"none"}} href="">TradingQnA</a>
          / <a style={{textDecoration:"none"}} href="">Twitter</a> 
          </p>
        </div>
      </div>
    </div>
  )
}

export default Team