import { useState } from 'react';
import { languages } from '../languages/languages';

export default function PinPage({ language, onSuccess, onBack }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const t = languages[language];

  const handlePinInput = (num) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 4) {
        if (newPin === '1234') {
          setTimeout(() => {
            onSuccess();
            setPin('');
            setError('');
          }, 300);
        } else {
          setError('Неверный ПИН');
          setTimeout(() => {
            setPin('');
            setError('');
          }, 1000);
        }
      }
    }
  };

  const handlePinClear = () => {
    setPin('');
    setError('');
  };

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center bg-primary bg-gradient">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-5">
            <div className="card shadow-lg border-0">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                    <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                      <line x1="1" y1="10" x2="23" y2="10"/>
                    </svg>
                  </div>
                  <h3 className="fw-bold">{t.enterPin}</h3>
                  <p className="text-muted">{t.pinHint}</p>
                </div>

                <div className="d-flex justify-content-center gap-3 mb-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="rounded-circle bg-primary"
                      style={{
                        width: '18px',
                        height: '18px',
                        opacity: pin.length > i ? 1 : 0.3
                      }}
                    />
                  ))}
                </div>

                {error && (
                  <div className="alert alert-danger text-center py-2 mb-3">{error}</div>
                )}

                <div className="row g-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <div key={num} className="col-4">
                      <button
                        className="btn btn-outline-primary w-100 py-3 fs-4 fw-bold"
                        onClick={() => handlePinInput(num.toString())}
                      >
                        {num}
                      </button>
                    </div>
                  ))}
                  <div className="col-4">
                    <button
                      className="btn btn-outline-danger w-100 py-3"
                      onClick={handlePinClear}
                    >
                      ✕
                    </button>
                  </div>
                  <div className="col-4">
                    <button
                      className="btn btn-outline-primary w-100 py-3 fs-4 fw-bold"
                      onClick={() => handlePinInput('0')}
                    >
                      0
                    </button>
                  </div>
                  <div className="col-4">
                    <button
                      className="btn btn-outline-secondary w-100 py-3"
                      onClick={onBack}
                    >
                      ←
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
