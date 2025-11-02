import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          We’re redefining trading in India.
          <br />
          Smarter tools, transparent pricing, and technology that empowers you.
        </h1>
      </div>

      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5">
          <p>
            TradeX was founded with one simple mission — to make trading and
            investing accessible, affordable, and truly transparent for everyone
            in India. What started as a small vision is now a growing movement
            of empowered traders and investors.
          </p>
          <p>
            By combining lightning-fast platforms, modern analytics, and
            near-zero brokerage fees, TradeX is helping users take full control
            of their financial journey.
          </p>
          <p>
            Today, thousands of active clients place trades daily through our
            next-gen ecosystem — from equities and derivatives to mutual funds
            and commodities — all powered by TradeX technology.
          </p>
        </div>

        <div className="col-6 p-5">
          <p>
            Beyond trading, we’re deeply committed to financial education and
            community building. Through our open learning initiatives and
            mentorship programs, we’re helping India’s new generation of
            investors grow smarter.
          </p>
          <p>
            <a href="" style={{ textDecoration: "none" }}>
              TradeX Capital
            </a>
            , our innovation and investment arm, supports fintech startups that
            share our vision of transforming the Indian financial ecosystem.
          </p>
          <p>
            And we’re just getting started — explore our blog, follow our
            journey, or join the TradeX community to see what’s next.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
