import { languages } from '../languages/languages';

export default function MenuPage({ language, balance, onNavigate, onExit }) {
  const t = languages[language];

  return (
    <div className="vh-100 bg-primary bg-gradient">
      <div className="container py-4 py-md-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-lg border-0">
              <div className="card-body p-4">
                <h3 className="text-center fw-bold mb-4">{t.mainMenu}</h3>

                <div className="card bg-primary bg-opacity-10 border-0 mb-4">
                  <div className="card-body text-center py-4">
                    <p className="text-muted mb-2">{t.balance}</p>
                    <h2 className="fw-bold text-primary mb-0">{balance.toLocaleString()} {t.soms}</h2>
                  </div>
                </div>

                <div className="d-grid gap-3">
                  <button
                    className="btn btn-outline-primary btn-lg py-3 d-flex align-items-center justify-content-center gap-2"
                    onClick={() => onNavigate('checkBalance')}
                  >
                    <span>💰</span>
                    <span>{t.checkBalance}</span>
                  </button>
                  <button
                    className="btn btn-outline-danger btn-lg py-3 d-flex align-items-center justify-content-center gap-2"
                    onClick={() => onNavigate('withdraw')}
                  >
                    <span>💳</span>
                    <span>{t.withdraw}</span>
                  </button>
                  <button
                    className="btn btn-outline-success btn-lg py-3 d-flex align-items-center justify-content-center gap-2"
                    onClick={() => onNavigate('deposit')}
                  >
                    <span>💵</span>
                    <span>{t.deposit}</span>
                  </button>
                  <button
                    className="btn btn-outline-info btn-lg py-3 d-flex align-items-center justify-content-center gap-2"
                    onClick={() => onNavigate('history')}
                  >
                    <span>📋</span>
                    <span>{t.transactionHistory}</span>
                  </button>
                </div>

                <button
                  className="btn btn-outline-secondary w-100 mt-4 py-2 d-flex align-items-center justify-content-center gap-2"
                  onClick={onExit}
                >
                  <span>🚪</span>
                  <span>{t.exit}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
