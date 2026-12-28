import "./venue-sections.css";

export function BoxCricketSection() {
  return (
    <section id="box-cricket" className="jkx">
      <div className="jkx-wrap">
        <div className="jkx-head">
          <h2>Box Cricket Events</h2>
          <p>
            Box cricket tournaments under lights, organised by JK Sports &amp; Media
            Ventures
          </p>
        </div>
        <div className="jkx-box">
          <figure>
            <img
              src="/static/images/box-cricket/match.webp"
              alt="Box cricket match in progress inside a floodlit, netted turf arena"
              width={1040}
              height={692}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure>
            <img
              src="/static/images/box-cricket/man-of-the-match.webp"
              alt="Man of the Match award being presented at the VVIP Box Cricket Cup 2024"
              width={1040}
              height={692}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure>
            <img
              src="/static/images/box-cricket/players.webp"
              alt="Three men talking on the turf at a box cricket event"
              width={1040}
              height={692}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
        <div className="jkx-cta">
          <a className="jkx-btn" href="#contact">
            Plan a Box Cricket Event
          </a>
        </div>
      </div>
    </section>
  );
}
