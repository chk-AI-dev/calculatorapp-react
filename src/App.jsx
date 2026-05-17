import { useEffect, useState } from 'react';
import Calculator from './components/Calculator.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <main className="calculator-container">
      <ThemeToggle isDark={isDark} onToggle={() => setIsDark((value) => !value)} />
      <Calculator />
    </main>
  );
}
