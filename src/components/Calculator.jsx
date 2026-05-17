import { useCallback, useEffect, useState } from 'react';
import ButtonPanel from './ButtonPanel.jsx';
import Display from './Display.jsx';

const buttons = [
  { label: 'C', action: 'clear', className: 'function' },
  { label: '⌫', action: 'delete', className: 'function' },
  { label: '%', action: 'percent', className: 'function' },
  { label: '÷', value: '/', className: 'operator' },
  { label: '7', value: '7' },
  { label: '8', value: '8' },
  { label: '9', value: '9' },
  { label: '×', value: '*', className: 'operator' },
  { label: '4', value: '4' },
  { label: '5', value: '5' },
  { label: '6', value: '6' },
  { label: '−', value: '-', className: 'operator' },
  { label: '1', value: '1' },
  { label: '2', value: '2' },
  { label: '3', value: '3' },
  { label: '+', value: '+', className: 'operator' },
  { label: '0', value: '0', className: 'wide' },
  { label: '.', value: '.' },
  { label: '=', action: 'equals', className: 'equals' },
];

function calculate(expression) {
  try {
    const sanitized = expression.replace(/[^0-9.+\-*/()%]/g, '');
    const result = Function(`return ${sanitized}`)();
    return Number.isFinite(result) ? String(result) : 'Error';
  } catch {
    return 'Error';
  }
}

export default function Calculator() {
  const [value, setValue] = useState('0');
  const [hasResult, setHasResult] = useState(false);

  const updateValue = useCallback((next) => {
    setValue(next === '' ? '0' : next);
  }, []);

  const handleAction = useCallback(
    (action, buttonValue) => {
      const current = value === '0' ? '' : value;
      const replaceAfterResult = hasResult || value === 'Error';
      const isDigitOrDot = buttonValue && /^[0-9.]$/.test(buttonValue);

      if (action === 'clear') {
        setHasResult(false);
        updateValue('0');
        return;
      }

      if (action === 'delete') {
        setHasResult(false);
        updateValue(current.slice(0, -1));
        return;
      }

      if (action === 'percent') {
        setHasResult(false);
        const number = parseFloat(current);
        updateValue(Number.isFinite(number) ? String(number / 100) : '0');
        return;
      }

      if (action === 'equals') {
        setHasResult(true);
        updateValue(calculate(current));
        return;
      }

      if (buttonValue) {
        if (replaceAfterResult && isDigitOrDot) {
          setHasResult(false);
          updateValue(buttonValue);
          return;
        }

        setHasResult(false);
        updateValue(current + buttonValue);
      }
    },
    [updateValue, value, hasResult],
  );

  useEffect(() => {
    function handleKeyDown(event) {
      const key = event.key;
      const printable = /^[0-9]$/.test(key) || ['+', '-', '*', '/', '.', '%', '(', ')'].includes(key);
      if (printable) {
        event.preventDefault();
        const current = value === '0' ? '' : value;
        const replaceAfterResult = hasResult || value === 'Error';
        const isDigitOrDot = /^[0-9.]$/.test(key);

        if (replaceAfterResult && isDigitOrDot) {
          setHasResult(false);
          updateValue(key);
          return;
        }

        setHasResult(false);
        updateValue(current + key);
      }
      if (key === 'Enter' || key === '=') {
        event.preventDefault();
        setHasResult(true);
        updateValue(calculate(value));
      }
      if (key === 'Backspace') {
        event.preventDefault();
        setHasResult(false);
        const current = value === '0' ? '' : value;
        updateValue(current.slice(0, -1));
      }
      if (key.toLowerCase() === 'c') {
        event.preventDefault();
        setHasResult(false);
        updateValue('0');
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [updateValue, value, hasResult]);

  return (
    <div className="calculator">
      <Display value={value} />
      <ButtonPanel buttons={buttons} onPress={handleAction} />
    </div>
  );
}
