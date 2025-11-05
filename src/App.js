import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import LanguagePage from './pages/LanguagePage';
import PinPage from './pages/PinPage';
import WelcomePage from './pages/WelcomePage';
import MenuPage from './pages/MenuPage';
import CheckBalancePage from './pages/CheckBalancePage';
import WithdrawPage from './pages/WithdrawPage';
import DepositPage from './pages/DepositPage';
import HistoryPage from './pages/HistoryPage';

export default function App() {
  const [page, setPage] = useState('language');
  const [language, setLanguage] = useState('ru');
  const [balance, setBalance] = useState(5000);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const savedLang = localStorage.getItem('bankLang');
    const savedBalance = localStorage.getItem('bankBalance');
    const savedTransactions = localStorage.getItem('bankTransactions');

    if (savedLang) setLanguage(savedLang);
    if (savedBalance) setBalance(parseFloat(savedBalance));
    if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
  }, []);

  useEffect(() => {
    localStorage.setItem('bankLang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('bankBalance', balance.toString());
  }, [balance]);

  useEffect(() => {
    localStorage.setItem('bankTransactions', JSON.stringify(transactions));
  }, [transactions]);

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    setPage('pin');
  };

  const addTransaction = (type, amount) => {
    const transaction = {
      id: Date.now(),
      type,
      amount,
      date: new Date().toLocaleString(language === 'ru' ? 'ru-RU' : language === 'kg' ? 'ky-KG' : 'en-US')
    };
    setTransactions([transaction, ...transactions]);
  };

  const handleWithdraw = (amount) => {
    setBalance(balance - amount);
    addTransaction('withdrawal', amount);
  };

  const handleDeposit = (amount) => {
    setBalance(balance + amount);
    addTransaction('deposit', amount);
  };

  const handleExit = () => {
    setPage('language');
  };

  if (page === 'language') {
    return <LanguagePage onSelectLanguage={handleLanguageSelect} />;
  }

  if (page === 'pin') {
    return <PinPage language={language} onSuccess={() => setPage('welcome')} onBack={() => setPage('language')} />;
  }

  if (page === 'welcome') {
    return <WelcomePage language={language} onLogin={() => setPage('menu')} />;
  }

  if (page === 'menu') {
    return <MenuPage language={language} balance={balance} onNavigate={setPage} onExit={handleExit} />;
  }

  if (page === 'checkBalance') {
    return <CheckBalancePage language={language} balance={balance} onBack={() => setPage('menu')} />;
  }

  if (page === 'withdraw') {
    return <WithdrawPage language={language} balance={balance} onWithdraw={handleWithdraw} onBack={() => setPage('menu')} />;
  }

  if (page === 'deposit') {
    return <DepositPage language={language} balance={balance} onDeposit={handleDeposit} onBack={() => setPage('menu')} />;
  }

  if (page === 'history') {
    return <HistoryPage language={language} transactions={transactions} onBack={() => setPage('menu')} />;
  }

  return null;
}
