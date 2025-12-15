import { useCallback, useEffect, useMemo, useState } from "react";
import api from "../api";
import "./services.css";

const Services = () => {
  const [allServices, setAllServices] = useState([]);
  const [slots, setSlots] = useState({ standard: null, others: null });
  const [loading, setLoading] = useState(true);

  const getImagePath = (filename) => `/images/${filename}`;

  const getServiceImage = (serviceName) => {
    if (!serviceName) return "";
    const normalized = serviceName.toLowerCase();

    if (normalized === "chibi") return getImagePath("chibi8.png");
    if (normalized === "pixel art") return getImagePath("PIXEL_SAMPLE1.gif");
    if (normalized === "pets") return getImagePath("pet_sample1.png");
    if (normalized === "assets") return getImagePath("others_sample2.png");

    return getImagePath(`${normalized.replace(/\s/g, "")}_sample.png`);
  };

  const fetchServicesData = useCallback(async () => {
    try {
      const res = await api.get("/services");
      const data = res.data;

      setAllServices(data);

      const standardGroup = data.find((s) => s.group === "standard");
      const othersGroup = data.find((s) => s.group === "others");

      setSlots({
        standard: standardGroup ? standardGroup.slots : 0,
        others: othersGroup ? othersGroup.slots : 0,
      });
    } catch (error) {
      console.error("Failed to fetch services data:", error);
      setAllServices([]);
      setSlots({ standard: 0, others: 0 });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServicesData();
  }, [fetchServicesData]);

  const standardServices = useMemo(
    () => allServices.filter((s) => s.group === "standard"),
    [allServices]
  );

  const otherServices = useMemo(
    () => allServices.filter((s) => s.group === "others"),
    [allServices]
  );

  const renderSlots = (slotCount) => {
    if (loading || slotCount === null) {
      return (
        <div className="slots-container">
          <span className="slot-pill">Loading slots...</span>
        </div>
      );
    }
    const text = slotCount === 1 ? "1 slot left" : `${slotCount} slots left`;
    return (
      <div className="slots-container">
        <span className="slot-pill">{text}</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div
        className="loading-text"
        style={{ textAlign: "center", paddingTop: "50px" }}
      >
        Loading Services...
      </div>
    );
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="services-page">
      <div className="main-content-wrapper">
        <main className="content-container">
          {/* STANDARD ANIME STYLE SECTION */}
          <section id="standard-anime">
            <h2 className="section-title">Standard Anime Style</h2>
            {renderSlots(slots.standard)}

            <div className="services-grid">
              {standardServices.map((service, index) => (
                <div key={service._id} className="service-card">
                  <div className="card-img-wrapper aspect-tall">
                    {/* 👇 UPDATED: Use the new helper function */}
                    <img
                      src={getServiceImage(service.serviceName)}
                      alt={service.serviceName}
                      className="card-img"
                    />
                  </div>
                  <div className="card-content">
                    <h3 className="card-title">
                      {service.serviceName.toUpperCase()}
                    </h3>
                    <p className="card-price">
                      Price: ${service.priceUSD} | {service.pricePHP} PHP
                    </p>
                    <p className="card-desc">
                      {service.description ||
                        "A detailed illustration of a character of your choice."}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <hr className="divider" />

          {/* OTHERS SECTION */}
          <section id="others">
            <div className="others-wrapper">
              <h2 className="section-title" style={{ marginBottom: "0" }}>
                OTHERS
              </h2>
              <span
                className="section-subtitle"
                style={{
                  textAlign: "center",
                  display: "block",
                  marginBottom: "1rem",
                  fontWeight: "bold",
                }}
              >
                (chibi, pixel, pets, etc.)
              </span>

              {renderSlots(slots.others)}

              <div className="others-grid">
                {otherServices.map((service, index) => {
                  const isWide =
                    service.serviceName.toLowerCase() === "chibi" ||
                    service.serviceName.toLowerCase() === "pets";
                  const isSquare =
                    service.serviceName.toLowerCase() === "pixel art" ||
                    service.serviceName.toLowerCase() === "assets";

                  let aspectRatioStyle = {};
                  if (isWide) aspectRatioStyle = { aspectRatio: "4/3" };
                  if (isSquare) aspectRatioStyle = { aspectRatio: "1/1" };

                  return (
                    <div key={service._id} className="service-card">
                      <div
                        className="card-img-white-bg"
                        style={aspectRatioStyle}
                      >
                        {/* 👇 UPDATED: Use the new helper function here too */}
                        <img
                          src={getServiceImage(service.serviceName)}
                          alt={service.serviceName}
                          className="img-contain"
                        />
                      </div>
                      <div className="card-content">
                        <h3 className="card-title">
                          {service.serviceName.toUpperCase()}
                        </h3>
                        <p className="card-price">
                          Price: ${service.priceUSD} | {service.pricePHP} PHP
                        </p>
                        <p className="card-desc">
                          {service.description ||
                            "A detailed illustration of a character of your choice."}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <hr className="divider" />

          {/* TERMS OF SERVICE */}
          <section id="commission-info" className="info-section">
            <div className="policy-notice-box">
              <p>
                All pieces come with a plain background included. For simple
                custom background, there is an additional charge of $5, while
                more detailed backgrounds are priced at $10.
                <br />
                <br />
                For clarifications and inquiries, contact me on{" "}
                <strong>nesakii18@gmail.com</strong>
              </p>
            </div>

            <div className="info-grid">
              <div className="info-group">
                <h3 className="info-title">Includes</h3>
                <ul className="info-list">
                  <li>Plain Background (color of choice if suggested)</li>
                  <li>Transparent PNG version</li>
                  <li>With and without watermark versions</li>
                  <li>
                    Will send finished piece via email to preserve its image
                    quality.
                  </li>
                </ul>
              </div>

              <div className="info-group">
                <h3 className="info-title">Can do:</h3>
                <ul className="info-list">
                  <li>Original characters</li>
                  <li>Fanart (shows, games, VTubers, etc.)</li>
                  <li>
                    Mascots (creatures, animals, etc., as long as reference is
                    provided)
                  </li>
                </ul>
              </div>

              <div className="info-group">
                <h3 className="info-title">Can't do:</h3>
                <ul className="info-list">
                  <li>Mecha</li>
                  <li>Furry</li>
                  <li>Realism (people, animals, etc.)</li>
                </ul>
              </div>

              <div className="info-group">
                <h3 className="info-title">Details:</h3>
                <ul className="info-list">
                  <li>
                    Regular updates at each stage: Sketch, Colored Sketch,
                    Lineart + Base Colors, and Final.
                  </li>
                  <li>Turnaround time: 7 - 14 days</li>
                </ul>
              </div>

              <div className="info-group">
                <h3 className="info-title">Important</h3>
                <ul className="info-list">
                  <li>
                    <strong>NO REFUNDS.</strong> Ensure that my art style and
                    works align with your vision before proceeding with the
                    commission.
                  </li>
                  <li>Upfront payment.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* PART 2: TERMS OF SERVICE */}
          <section id="terms-of-service" className="policy-section">
            <h2 className="policy-header">TERMS OF SERVICES</h2>

            <div className="policy-group">
              <h4 className="policy-title">GENERAL</h4>
              <ul className="policy-list">
                <li>All works will be done in my art style.</li>
                <li>
                  I reserve the right to decline any request if I feel it is
                  beyond my capability.
                </li>
                <li>
                  I will notify you once the commission is complete. The work
                  will be sent via email.
                </li>
                <li>
                  This includes a full resolution image (PNG), one with and
                  without watermark and a transparent format.
                </li>
              </ul>
            </div>

            <div className="policy-group">
              <h4 className="policy-title">PAYMENTS</h4>
              <ul className="policy-list">
                <li>Payment is strictly upfront.</li>
                <li>
                  50% deposit of the total commission can be made prior to
                  completion.
                </li>
              </ul>
            </div>

            <div className="policy-group">
              <h4 className="policy-title">REVISIONS</h4>
              <ul className="policy-list">
                <li>
                  I will not charge for the first three revisions during the
                  sketching process. Any more than that will cost additional
                  fees.
                </li>
                <li>
                  If the commission is in the lining / rendering process, any
                  major revisions are not allowed.
                </li>
              </ul>
            </div>

            <div className="policy-group">
              <h4 className="policy-title">USE</h4>
              <ul className="policy-list">
                <li>
                  You may use the commissioned work as social media profile
                  pictures, desktop backgrounds or wallpapers. You may post the
                  work on your social media. Credits are optional but very
                  appreciated.
                </li>
              </ul>
            </div>

            <div className="policy-group">
              <h4 className="policy-title">INTELLECTUAL PROPERTY RIGHTS</h4>
              <ul className="policy-list">
                <li>
                  The copyright of this artwork remains with the artist. The
                  images can not be traced, reproduced, copied, transmitted, or
                  manipulated without the artist's consent. All rights reserved.
                </li>
              </ul>
            </div>

            <div className="policy-group">
              <h4 className="policy-title">REFUNDS & CANCELLATIONS</h4>
              <ul className="policy-list">
                <li>
                  No refunds. Please make sure that I am the artist you want to
                  work on the piece.
                </li>
                <li>
                  You can cancel the commission as long as it hasn't been paid.
                </li>
              </ul>
            </div>

            <div className="policy-group">
              <h4 className="policy-title">COMMUNICATION</h4>
              <ul className="policy-list">
                <li>
                  I will send updates 2-5 days or every advancement I make on
                  the commission.
                </li>
              </ul>
            </div>
          </section>

          {/* PAGE FOOTER */}
          <div className="services-footer">
            <img
              alt="profile"
              className="comm-form-img"
              src={getImagePath("commform1.png")}
              style={{ width: "200px", margin: "0 auto 20px auto" }}
            />
            <div>
              <button onClick={scrollToTop} className="btn-return-top">
                RETURN TO TOP
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Services;
