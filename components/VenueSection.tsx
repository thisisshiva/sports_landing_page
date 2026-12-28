import "./venue-sections.css";

export function VenueSection() {
  return (
    <section id="venue" className="jkx">
      <div className="jkx-wrap">
        <div className="jkx-head">
          <h2>Our Venue: CK Oval Cricket Ground</h2>
          <p>A floodlit cricket ground in Sector 146, managed by our team</p>
        </div>
        <figure className="jkx-pano">
          <img
            src="/static/images/venue/ck-oval-night.jpg"
            alt="Wide view of CK Oval Cricket Ground at night with all floodlights on"
            width={1280}
            height={340}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div className="jkx-venue">
          <figure>
            <img
              src="/static/images/venue/tents.webp"
              alt="Team tents and seating along the boundary rope during a night match"
              width={1600}
              height={1200}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Team tents and boundary seating</figcaption>
          </figure>
          <figure>
            <img
              src="/static/images/venue/unity-cup-stage.webp"
              alt="Event stage with a sponsor backdrop for the Unity Cup 2026"
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Unity Cup 2026 stage</figcaption>
          </figure>
          <div className="jkx-card">
            <div>
              <h3>CK Oval Cricket Ground</h3>
              <dl>
                <dt>Location</dt>
                <dd>Sector 146</dd>
                <dt>Managed by</dt>
                <dd>JK Sports &amp; Media Ventures Pvt. Ltd.</dd>
              </dl>
            </div>
            <a className="jkx-btn" href="#contact">
              Enquire About the Venue
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
