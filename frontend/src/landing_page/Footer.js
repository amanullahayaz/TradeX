import React from "react";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#212529", color: "#f8f9fa" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col">
            <img src="media/images/TradexLogo.png" style={{ width: "50%" }} alt="TradeX Logo" />
            <p>
              &copy; 2025 TradeX Technologies Pvt. Ltd. All rights reserved.
            </p>
          </div>

          <div className="col">
            <p className="fw-bold">Company</p>
            <a href="" style={{ color: "#f8f9fa" }}>About</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>Products</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>Pricing</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>Referral Program</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>Careers</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>TradeX Tech</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>Press & Media</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>CSR Initiatives</a><br />
          </div>

          <div className="col">
            <p className="fw-bold">Support</p>
            <a href="" style={{ color: "#f8f9fa" }}>Contact Us</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>Help Center</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>Blog</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>List of Charges</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>Downloads & Resources</a><br />
          </div>

          <div className="col">
            <p className="fw-bold">Account</p>
            <a href="" style={{ color: "#f8f9fa" }}>Open an Account</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>Fund Transfer</a><br />
            <a href="" style={{ color: "#f8f9fa" }}>TradeX Challenge</a><br />
          </div>
        </div>

        <div className="mt-5 text-muted" style={{ fontSize: "14px", color: "rgb(200, 200, 200)" }}>
          <p>
            <strong>TradeX Broking Ltd.</strong> is a SEBI registered broker and a member of NSE & BSE.
            TradeX is a SEBI registered depository participant and is a member of MCX.
            Registered Address: TradeX Technologies Pvt. Ltd., #201, Bengaluru - 560078, Karnataka, India.
            For any trading-related queries, please write to <a href="mailto:support@tradex.com" style={{ color: "rgb(200, 200, 200)" }}>support@tradex.com</a>.
          </p>
          <p>
            To file a complaint on SEBI SCORES, you must first register on the SCORES portal. The mandatory details for registration include your name, PAN, address, mobile number, and email ID. The platform, which was upgraded to SCORES 2.0 in April 2024, is designed to provide effective communication and speedy resolution of investor grievances.
          </p>

          <p>
            Investments in securities markets are subject to market risks.
            Please read all related documents carefully before investing.
          </p>

          <p>
            “Prevent unauthorized transactions in your account. Update your mobile number and email ID with your broker.
            Receive transaction details directly from the Exchange via SMS/email daily.
            Trade responsibly. Trade with confidence. Trade with <strong>TradeX</strong>.”
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;