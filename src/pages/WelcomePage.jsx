import { languages } from '../languages/languages';

export default function WelcomePage({ language, onLogin }) {
  const t = languages[language];

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center bg-primary bg-gradient">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5 text-center">
                <div className="mb-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-4 mb-3">
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                      <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                  </div>
                </div>
                <h2 className="mb-4 fw-bold">{t.welcome}</h2>
                <button
                  className="btn btn-primary btn-lg px-5 py-3"
                  onClick={onLogin}
                >
                  {t.login}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
