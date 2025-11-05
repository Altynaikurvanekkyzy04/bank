import { languages } from '../languages/languages';

export default function HistoryPage({ language, transactions, onBack }) {
  const t = languages[language];

  return (
    <div className="vh-100 bg-primary bg-gradient">
      <div className="container py-4 py-md-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <div className="card shadow-lg border-0">
              <div className="card-body p-4">
                <h3 className="text-center fw-bold mb-4">{t.transactionHistory}</h3>

                {transactions.length === 0 ? (
                  <div className="text-center py-5 text-muted">
                    <div style={{fontSize: '48px', opacity: 0.5}} className="mb-3">📋</div>
                    <p>{t.noTransactions}</p>
                  </div>
                ) : (
                  <div className="list-group list-group-flush mb-3">
                    {transactions.map((transaction) => (
                      <div
                        key={transaction.id}
                        className={`list-group-item border-0 mb-2 rounded ${
                          transaction.type === 'withdrawal' ? 'bg-danger bg-opacity-10' : 'bg-success bg-opacity-10'
                        }`}
                      >
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="mb-1 fw-semibold">
                              {transaction.type === 'withdrawal' ? t.withdrawal : t.depositAction}
                            </h6>
                            <small className="text-muted">{transaction.date}</small>
                          </div>
                          <h5 className={`mb-0 fw-bold ${
                            transaction.type === 'withdrawal' ? 'text-danger' : 'text-success'
                          }`}>
                            {transaction.type === 'withdrawal' ? '-' : '+'}
                            {transaction.amount.toLocaleString()} {t.soms}
                          </h5>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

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
