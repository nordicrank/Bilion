
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

const Navbar = () => {
  return (
    <header className="container-fluid sticky-top border-bottom p-0 bg-white">
      <div className="container-lg d-flex px-3 py-2 p-lg-3 align-items-center">
        <a href="#" className="navbar-brand col col-lg-auto p-0">
          <img src="https://bilion.se/static/bilion-jamfor-bilhandlare.png" className="logo" alt="Bilion" />
        </a>
        
        {/* Mobile menu toggle */}
        <div className="d-flex d-lg-none">
          <button className="btn d-flex align-items-center px-3 border-0 small text-dark">
            <i className="bi bi-search me-2"></i> Sök
          </button>
          <button className="btn border-start" type="button">
            <i className="bi bi-list fs-3"></i>
          </button>
        </div>

        {/* Desktop Links */}
        <nav className="d-none d-lg-flex col align-items-center justify-content-end">
          <ul className="list-unstyled d-flex align-items-center m-0 gap-4 small fw-medium">
            <li><a href="#" className="nav-link text-dark"><i className="bi bi-search me-2"></i> Sök</a></li>
            <li><a href="#" className="nav-link text-dark">Alla bilförsäljare</a></li>
            <li><a href="#" className="nav-link text-dark">Bilhandlare</a></li>
            <li><a href="#" className="btn btn-primary fw-bold px-4">Värdera bil <i className="bi bi-arrow-right-short"></i></a></li>
          </ul>
          <ul className="list-unstyled d-flex align-items-center m-0 ms-4 gap-4 small fw-medium">
            <li><a href="#" className="nav-link text-dark">Så fungerar det</a></li>
            <li><a href="#" className="btn btn-sm btn-outline-dark fw-bold">För bilförsäljare</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

const Hero = () => {
  const [activeTab, setActiveTab] = useState('vardering');

  return (
    <div className="container-lg mt-lg-5">
      <div className="row py-lg-5 d-flex align-items-top">
        {/* Left Column */}
        <div className="col-lg-6 px-0 mb-4 mb-lg-0">
          <div className="pe-lg-5 d-flex flex-column position-relative">
            <div className="py-3 px-4">
              <h1 className="display-5 fw-bold lh-1 mb-2 mb-lg-3 mt-lg-5 mt-1">
                Värdera, sälj och jämför. Trygg bilaffär med Bilion
              </h1>
              <p className="mb-lg-4 mb-0 fs-3 text-dark d-flex align-items-center">
                Bilvärdering utan krångel 
                <img src="https://bilion.se/static/bilion-bilhandel-ikon.png" className="ms-2" alt="icon" style={{width: '32px'}} />
              </p>
            </div>
            <div className="position-relative px-4 px-lg-0">
              <img src="https://bilion.se/static/varfor-bilion.jpg" className="w-100 img-start rounded" alt="Trygg bilaffär" />
              <div className="bubble position-absolute d-none d-md-block">
                Bilion hjälper dig få högsta möjliga bud för din bil, utan krångel. Vi samlar bud från flera bilhandlare och bilförsäljare i Sverige och hjälper dig jämföra och välja det som passar dig bäst.
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="col-lg-6 px-lg-4">
          <div className="tabs small">
            <ul className="nav nav-tabs ms-md-3 ms-2" role="tablist">
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'vardering' ? 'active' : ''}`}
                  onClick={() => setActiveTab('vardering')}
                >Bilvärdering</button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'forsaljning' ? 'active' : ''}`}
                  onClick={() => setActiveTab('forsaljning')}
                >Bilförsäljning</button>
              </li>
            </ul>
          </div>
          <div className="p-4 p-lg-5 bg-white rounded-3 shadow-sm border mt-n1">
            {activeTab === 'vardering' ? (
              <form>
                <h2 className="lh-1 fw-bold h3 mb-2">Värdera din bil gratis</h2>
                <p className="mb-4 text-secondary small">Bilvärdering på dina villkor. Du förbinder dig <u>inte</u> till något.</p>

                <div className="p-3 p-lg-4 rounded-3 border bg-light mb-4 shadow-sm">
                  <div className="row mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-bold">Registreringsnummer</label>
                      <input type="text" className="form-control form-control-lg regnr" placeholder="ABC123" />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-bold">Mätarställning (mil)</label>
                      <input type="text" className="form-control form-control-lg" placeholder="2500" />
                    </div>
                  </div>

                  <p className="fw-bold mb-3">Jag vill:</p>
                  <div className="list-group gap-2 border-0 mb-4">
                    <label className="list-group-item d-flex align-items-center rounded-3 border py-3 px-4 bg-white">
                      <input className="form-check-input me-3" type="radio" name="avsikt" defaultChecked />
                      <div>
                        <i className="bi bi-cash-stack me-2"></i>
                        <strong>Sälja bilen</strong>
                      </div>
                    </label>
                    <label className="list-group-item d-flex align-items-center rounded-3 border py-3 px-4 bg-white">
                      <input className="form-check-input me-3" type="radio" name="avsikt" />
                      <div>
                        <i className="bi bi-arrow-clockwise me-2"></i>
                        <strong>Göra inbytesaffär</strong>
                      </div>
                    </label>
                    <label className="list-group-item d-flex align-items-center rounded-3 border py-3 px-4 bg-white">
                      <input className="form-check-input me-3" type="radio" name="avsikt" />
                      <div>
                        <i className="bi bi-question-square me-2"></i>
                        <strong>Få reda på värdet</strong>
                      </div>
                    </label>
                  </div>

                  <button type="submit" className="btn btn-lg btn-primary w-100 fw-bold py-3 glow">
                    Gå vidare <i className="bi bi-arrow-right-short ms-2"></i>
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-4 text-center">
                <h3 className="fw-bold">Hitta bilförsäljare</h3>
                <p>Sök och jämför bilhandlare i hela Sverige.</p>
                <select className="form-select form-select-lg mb-3">
                  <option>Välj län</option>
                  <option>Stockholms län</option>
                  <option>Västra Götalands län</option>
                  <option>Skåne län</option>
                </select>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Steps = () => {
  return (
    <section className="bg-white py-5 mt-5">
      <div className="container-lg py-5">
        <h2 className="fw-bold h1 mb-5">Så fungerar Bilion</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="d-flex align-items-start gap-3">
              <span className="cby">1</span>
              <div>
                <h3 className="h5 fw-bold mb-2">Fyll i registreringsnummer & miltal</h3>
                <p className="text-secondary small">Det tar mindre än en minut. Beskriv bilen och lämna dina kontaktuppgifter.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 border-start-lg">
            <div className="d-flex align-items-start gap-3">
              <span className="cby">2</span>
              <div>
                <h3 className="h5 fw-bold mb-2">Vi kontaktar bilhandlare åt dig</h3>
                <p className="text-secondary small">Vi skickar info till bilhandlare i ditt län eller närliggande orter.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 border-start-lg">
            <div className="d-flex align-items-start gap-3">
              <span className="cby">3</span>
              <div>
                <h3 className="h5 fw-bold mb-2">Du får bilens värde, ofta inom 24 h</h3>
                <p className="text-secondary small">Vi återkommer med bästa priset. Du väljer själv om du vill gå vidare.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Banner = () => {
  return (
    <div className="section-banner">
      <div className="container-lg text-center px-4">
        <h2 className="display-3 fw-bold text-white shadow-sm">Samlingsplatsen för Bilhandlare & Bilförsäljare</h2>
      </div>
    </div>
  );
};

const HandlareSection = () => {
  const logos = [
    { name: "Deluxe Bil", src: "https://bilion.se/static/deluxe-bil.png" },
    { name: "Husvagns-Expo", src: "https://bilion.se/static/husvagns-expo.png" },
    { name: "GT Performance Cars", src: "https://bilion.se/static/gt-performance.png" }
  ];

  return (
    <section className="py-5">
      <div className="container-lg py-5">
        <h2 className="fw-bold h1 mb-4 text-center">Populära bilhandlare just nu</h2>
        <div className="row g-4 mt-2">
          {logos.map((l, i) => (
            <div key={i} className="col-md-4">
              <div className="card h-100 p-5 text-center bg-white border">
                <div className="d-flex align-items-center justify-center h-100">
                  <h4 className="fw-bold">{l.name}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <a href="#" className="btn btn-primary fw-bold px-5 py-3">Alla bilhandlare <i className="bi bi-arrow-right-short ms-2"></i></a>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  return (
    <section className="bg-white py-5">
      <div className="container-lg py-5">
        <h2 className="fw-bold h1 mb-5">Vanliga frågor om att sälja bil via Bilion</h2>
        <div className="accordion" id="faq">
          <div className="accordion-item border-0 mb-3 shadow-sm rounded-3 overflow-hidden">
            <h3 className="accordion-header">
              <button className="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
                Hur vet jag att bilhandlarna är seriösa?
              </button>
            </h3>
            <div id="q1" className="accordion-collapse collapse show" data-bs-parent="#faq">
              <div className="accordion-body text-secondary">
                Alla bilhandlare på Bilion är noggrant utvalda och verifierade. Vi samlar recensioner och betyg från riktiga kunder via Google och visar endast seriösa aktörer.
              </div>
            </div>
          </div>
          <div className="accordion-item border-0 mb-3 shadow-sm rounded-3 overflow-hidden">
            <h3 className="accordion-header">
              <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q2">
                Vad kostar det att värdera bilen?
              </button>
            </h3>
            <div id="q2" className="accordion-collapse collapse" data-bs-parent="#faq">
              <div className="accordion-body text-secondary">
                Bilvärderingen är helt gratis och utan några som helst krav. Du förbinder dig inte till något när du skickar in en förfrågan.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white pt-5 border-top">
      <div className="container-lg py-5 px-4 px-md-0">
        <div className="row g-4">
          <div className="col-6 col-lg-3">
            <p className="h5 fw-bold mb-3">Bilförsäljare</p>
            <ul className="nav flex-column small gap-2">
              <li><a href="#" className="nav-link p-0 text-secondary">Alla bilförsäljare</a></li>
              <li><a href="#" className="nav-link p-0 text-secondary">Våra tjänster</a></li>
              <li><a href="#" className="nav-link p-0 text-secondary">Skaffa säljarprofil <span className="badge bg-primary text-dark ms-1">Gratis</span></a></li>
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <p className="h5 fw-bold mb-3">Bilhandlare</p>
            <ul className="nav flex-column small gap-2">
              <li><a href="#" className="nav-link p-0 text-secondary">Alla bilhandlare</a></li>
              <li><a href="#" className="nav-link p-0 text-secondary">Våra tjänster</a></li>
              <li><a href="#" className="nav-link p-0 text-secondary">Handlarprofil <span className="badge bg-info text-dark ms-1">Stick ut</span></a></li>
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <p className="h5 fw-bold mb-3">Bilion</p>
            <ul className="nav flex-column small gap-2">
              <li><a href="#" className="nav-link p-0 text-secondary">Om oss</a></li>
              <li><a href="#" className="nav-link p-0 text-secondary">Kontakt</a></li>
              <li><a href="#" className="nav-link p-0 text-secondary">Användarvillkor</a></li>
              <li><a href="#" className="nav-link p-0 text-secondary">Integritetspolicy</a></li>
            </ul>
          </div>
          <div className="col-6 col-lg-3 d-flex align-items-end">
            <img src="https://bilion.se/static/kopa-salja-bil.png" alt="footer car" className="img-fluid" />
          </div>
        </div>
        
        <div className="text-center pt-5 mt-5 border-top">
          <img src="https://bilion.se/static/bilion-jamfor-bilhandlare.png" className="logo my-3" alt="Bilion" />
          <p className="text-secondary small">Hitta rätt bilhandlare för din nästa affär.</p>
          <p className="fw-bold">Vi gör det enklare att köpa, sälja eller byta bil.</p>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Steps />
        <Banner />
        <HandlareSection />
        
        {/* Why section */}
        <section className="bg-white py-5">
          <div className="container-lg py-5 px-4 px-lg-0">
            <div className="row align-items-center">
              <div className="col-md-6">
                <span className="badge border border-dark text-dark px-3 py-2 rounded-pill mb-3">Vad är Bilion?</span>
                <h2 className="fw-bold h1 mb-4">En jämförelsetjänst innan bilaffären</h2>
                <hr style={{width: '30px', borderWidth: '3px', borderColor: '#ffde00', opacity: 1}} className="my-4" />
                <p className="mb-4">Vi samarbetar inte med enskilda bilhandlare, utan vi tar in bud från flera och du som kund ser bara det bästa buden. Du förblir anonym tills du själv vill bli kontaktad.</p>
                <ul className="list-unstyled d-grid gap-3 mb-5">
                  <li className="d-flex align-items-center"><i className="bi bi-arrow-right-circle-fill fs-3 me-3"></i> Jämföra bilhandlare med verifierade omdömen</li>
                  <li className="d-flex align-items-center"><i className="bi bi-arrow-right-circle-fill fs-3 me-3"></i> Ge dig snabba värderingar från flera handlare</li>
                  <li className="d-flex align-items-center"><i className="bi bi-arrow-right-circle-fill fs-3 me-3"></i> Alltid låta dig välja om du vill gå vidare</li>
                </ul>
                <a href="#" className="btn btn-primary fw-bold px-5 py-3">Börja här <i className="bi bi-arrow-right-short"></i></a>
              </div>
              <div className="col-md-6 mt-5 mt-md-0 text-center">
                <img src="https://bilion.se/static/bilaffar-borja-har.png" className="img-fluid" alt="Börja här" />
              </div>
            </div>
          </div>
        </section>

        <FAQ />

        {/* Start valuation prompt */}
        <div className="bg-white py-5 border-top">
          <div className="container-lg text-center py-5 px-4">
            <img src="https://bilion.se/static/i-bilionar.png" className="mb-4" alt="icon" style={{width: '80px'}} />
            <h2 className="fw-bold mb-3 h4">Vi hittar rätt bilhandlare för din bilaffär</h2>
            <p className="mb-5 text-secondary">Tillsammans med Sveriges bilförsäljare erbjuder vi smidiga bilvärderingar, utan krångel.</p>
            <a href="#" className="btn btn-primary fw-bold px-5 py-3 col-md-4 col-12">Värdera din bil <i className="bi bi-arrow-right-short ms-2"></i></a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
