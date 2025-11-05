import { useState } from 'react';
import { languages } from '../languages/languages';

export default function WithdrawPage({ language, balance, onWithdraw, onBack }) {
  const [error, setError] = useState('');
  const t = languages[language];
  const amounts = [100, 500, 1000, 2000, 5000, 10000];

  const handleWithdraw = (amount) => {
    if (balance >= amount) {
      onWithdraw(amount);
      setError('');
    } else {
      setError(t.insufficientFunds);
      setTimeout(() => setError(''), 2000);
    }
  };

  return (
    <div className="vh-100 bg-primary bg-gradient">
      <div className="container py-4 py-md-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-lg border-0">
              <div className="card-body p-4">
                <h3 className="text-center fw-bold mb-4">{t.withdraw}</h3>

                <div className="card bg-light border-0 mb-4">
                  <div className="card-body text-center py-3">
                    <p className="text-muted mb-1 small">{t.currentBalance}</p>
                    <h4 className="fw-bold mb-0">{balance.toLocaleString()} {t.soms}</h4>
                  </div>
                </div>

                {error && (
                  <div className="alert alert-danger text-center py-2 mb-3">{error}</div>
                )}

                <p className="text-center text-muted mb-3">{t.selectAmount}</p>

                <div className="row g-3 mb-4">
                  {amounts.map((amount) => (
                    <div key={amount} className="col-6">
                      <button
                        className="btn btn-outline-danger w-100 py-3 fw-semibold"
                        onClick={() => handleWithdraw(amount)}
                      >
                        {amount.toLocaleString()} {t.soms}
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  className="btn btn-secondary w-100 py-2"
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
