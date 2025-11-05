import { languages } from '../languages/languages';

export default function LanguagePage({ onSelectLanguage }) {
  return (
    <div className="vh-100 d-flex align-items-center justify-content-center bg-primary bg-gradient">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                      <line x1="8" y1="21" x2="16" y2="21"/>
                      <line x1="12" y1="17" x2="12" y2="21"/>
                    </svg>
                  </div>
                  <h2 className="fw-bold">{languages.ru.selectLanguage}</h2>
                </div>
                <div className="d-grid gap-3">
                  <button
                    className="btn btn-outline-primary btn-lg py-3"
                    onClick={() => onSelectLanguage('ru')}
                  >
                    🇷🇺 Русский
                  </button>
                  <button
                    className="btn btn-outline-primary btn-lg py-3"
                    onClick={() => onSelectLanguage('en')}
                  >
                    🇬🇧 English
                  </button>
                  <button
                    className="btn btn-outline-primary btn-lg py-3"
                    onClick={() => onSelectLanguage('kg')}
                  >
                    🇰🇬 Кыргызча
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
