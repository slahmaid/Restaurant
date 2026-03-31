export function Trust() {
  return (
    <section id="trust" className="trust" aria-labelledby="trust-heading">
      <div className="trust__inner">
        <div>
          <p id="trust-heading" className="visually-hidden">
            Reviews and recognition
          </p>
          <blockquote className="trust__quote">
            <p className="trust__stars" aria-hidden="true">
              ★★★★★
            </p>
            <p>
              “Mercato nails the balance between special-occasion polish and the
              comfort of a neighborhood trattoria.”
            </p>
            <cite>— Seattle Table, 2025</cite>
          </blockquote>
          <blockquote className="trust__quote trust__quote--secondary">
            <p className="trust__stars" aria-hidden="true">
              ★★★★★
            </p>
            <p>“A wood-fired kitchen with real restraint—every plate has a point of view.”</p>
            <cite>— The Dining Ledger, 2025</cite>
          </blockquote>
        </div>
        <div className="trust__badges">
          <div>
            <p className="trust__badge-label">As seen in</p>
            <div className="trust__logos" role="list">
              <span className="trust__logo" role="listitem">
                Coastal Living
              </span>
              <span className="trust__logo" role="listitem">
                PNW Food
              </span>
              <span className="trust__logo" role="listitem">
                The Line
              </span>
            </div>
          </div>
          <div>
            <p className="trust__badge-label">Recognition</p>
            <div className="trust__awards" role="list">
              <span className="trust__award" role="listitem">
                James Beard semifinalist · Outstanding wine program
              </span>
              <span className="trust__award" role="listitem">
                Wine Spectator · Best of Award of Excellence
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
