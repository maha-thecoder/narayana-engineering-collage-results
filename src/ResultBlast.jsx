import "./ResultBlast.css";

const ResultBlast = ({ onClose }) => {
  return (
    <div className="blast-overlay">
      <div className="blast-box">
        <div className="blast-emoji">💥</div>
        <h1>Tension thesukoku mawaa 😎</h1>
        <p>Results vasthe sir cheptharu!</p>
        <button onClick={onClose}>Continue</button>
      </div>
    </div>
  );
};

export default ResultBlast;
