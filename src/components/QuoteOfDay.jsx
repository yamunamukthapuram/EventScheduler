const quotes = [
  "Success is not final; failure is not fatal: it is the courage to continue that counts.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Dream big. Work hard. Stay humble.",
  "Discipline is the bridge between goals and accomplishment.",
];

const QuoteOfDay = () => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  return <div className="quote">{randomQuote}</div>;
};

export default QuoteOfDay;
