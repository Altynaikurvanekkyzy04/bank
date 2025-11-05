import { languages } from '../languages/languages';

export default function CheckBalancePage({ language, balance, onBack }) {
  const t = languages[language];

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center bg-primary bg-gradient">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5 text-center">
                <div className="mb-4">
                  <span style={{fontSize: '64px'}}>💰</span>
                </div>
                <h3 className="mb-3">{t.currentBalance}</h3>
                <h1 className="display-3 fw-bold text-primary mb-4">{balance.toLocaleString()}</h1>
                <p className="text-muted fs-5">{t.soms}</p>
                <button
                  className="btn btn-primary px-5 py-3 mt-3"
                  onClick={onBack}
                >
                  {t.back}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
