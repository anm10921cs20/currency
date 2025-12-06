import { useEffect, useState } from 'react'
import './App.css'

const App = () => {
  const [amount, setAmount] = useState(1);
  const [fromCurency, setFromCurency] = useState('USD');
  const [toCurency, setToCurency] = useState('INR');
  const [convertAmount, setConvertAmount] = useState(null);
  const [exchangeRate, setexchangeRate] = useState(null);
 

  const handleAmount = (e) => {
    const value = parseFloat(e.target.value);
    setAmount(isNaN(value) ? 1 : value)
  }

  const handleFromCurrencyChange = (e) => {
    setFromCurency(e.target.value)
  }

  const handleToCurrencyChange = (e) => {
    setToCurency(e.target.value)
  }

  useEffect(() => {
    const api = async () => {
      try {
        
        const url = `https://v6.exchangerate-api.com/v6/e266d1daa7e16f7a4cf3c502/latest/${fromCurency}`;
        const response = await fetch(url);
        if (!response.ok) throw('Failed to fetch exchange rate');
        const value = await response.json();
        setexchangeRate(value.conversion_rates[toCurency]);
      } catch(error) {
        console.log(error);
      }
    }
    api()
  }, [fromCurency, toCurency])

  useEffect(() => {
    if(exchangeRate !== null) {
      setConvertAmount((amount * exchangeRate).toFixed(2));
    }
  }, [amount, exchangeRate])

  return (
    <>
      <div className='main-container'>
        <div className='content-main'>
          <div className='box'></div>
          <div className='content-container'>
            <h1>Currency Convertor</h1>
            <div className='input-container'>
              <label htmlFor="amount">Amount:</label>
              <input type="text" id="amount" value={amount} onChange={handleAmount} />
            </div>
            <div className='input-container'>
              <label htmlFor="fromCurency">From Currency:</label>
              <select name="fromcurrency" id="fromCurency" value={fromCurency} onChange={handleFromCurrencyChange}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="JPY">JPY</option>
                <option value="AUD">AUD</option>
                <option value="CAD">CAD</option>
                <option value="CNY">CNY</option>
                <option value="INR">INR</option>
                <option value="BRL">BRL</option>
                <option value="ZAR">ZAR</option>
              </select>
            </div>
            <div className='input-container'>
              <label htmlFor="toCurency">To Currency:</label>
              <select name="toCurrency" id="toCurency" value={toCurency} onChange={handleToCurrencyChange}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="JPY">JPY</option>
                <option value="AUD">AUD</option>
                <option value="CAD">CAD</option>
                <option value="CNY">CNY</option>
                <option value="INR">INR</option>
                <option value="BRL">BRL</option>
                <option value="ZAR">ZAR</option>
              </select>
            </div>
            <div className='result'>
              <p>{amount} {fromCurency} is equal to {convertAmount} {toCurency}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
