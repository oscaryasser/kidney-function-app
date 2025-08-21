import React, { useState } from "react";

function KidneyApp() {
  const [sCr, setSCr] = useState("");
  const [uCr, setUCr] = useState("");
  const [sK, setSK] = useState("");
  const [uK, setUK] = useState("");
  const [sX, setSX] = useState("");
  const [uX, setUX] = useState("");

  const [open, setOpen] = useState(null);

  const uCr_mmol = uCr ? parseFloat(uCr) * 88.4 / 100 : 0;
  const kcr = uK && uCr ? (parseFloat(uK) / uCr_mmol).toFixed(2) : "";
  const fek = uK && sK && uCr && sCr
    ? ((parseFloat(uK) * parseFloat(sCr)) / (parseFloat(sK) * parseFloat(uCr)) * 100).toFixed(2)
    : "";
  const fex = uX && sX && uCr && sCr
    ? ((parseFloat(uX) * parseFloat(sCr)) / (parseFloat(sX) * parseFloat(uCr)) * 100).toFixed(2)
    : "";

  const toggle = (section) => setOpen(open === section ? null : section);
  const resetAll = () => {
    setSCr("");
    setUCr("");
    setSK("");
    setUK("");
    setSX("");
    setUX("");
    setOpen(null);
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    margin: '6px 0',
    borderRadius: '8px',
    border: '1px solid #b0bec5',
    backgroundColor: '#e3f2fd',
    fontSize: '15px',
    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
  };

  const sectionStyle = {
    padding: '18px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    marginTop: '12px',
    backgroundColor: '#f9fbe7',
    boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
  };

  const buttonStyle = {
    width: '100%',
    padding: '12px',
    marginTop: '10px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#0288d1',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 3px 6px rgba(0,0,0,0.2)'
  };

  const resetButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#d32f2f'
  };

  const kcrInterpretation = kcr ? (parseFloat(kcr) > 2.5 ? 'Renal K⁺ wasting (mean 4.1)' : 'K⁺ conservation (mean 1.3)') : '';
  const fekInterpretation = fek ? (parseFloat(fek) > 9.5 ? 'Renal K⁺ wasting (mean 15%)' : parseFloat(fek) < 6.4 ? 'K⁺ conservation (mean 3%)' : 'Normal (4-16%, mean 8%)') : '';

  return (
    <div style={{ fontFamily: 'Verdana, sans-serif', maxWidth: 500, margin: 'auto', padding: '25px', backgroundColor: '#f0f4c3', borderRadius: '12px', boxShadow: '0 6px 12px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', color: '#37474f' }}>Kidney Function Toolkit</h2>

      <div style={{ ...sectionStyle, backgroundColor: '#bbdefb' }}>
        <h3>K/Cr Ratio & FEK Inputs</h3>
        <label>Serum Creatinine (mg/dL): </label>
        <input style={inputStyle} value={sCr} onChange={(e) => setSCr(e.target.value)} /><br />
        <label>Urine Creatinine (mg/dL): </label>
        <input style={inputStyle} value={uCr} onChange={(e) => setUCr(e.target.value)} /><br />
        <label>Serum K (mEq/L): </label>
        <input style={inputStyle} value={sK} onChange={(e) => setSK(e.target.value)} /><br />
        <label>Urine K (mEq/L): </label>
        <input style={inputStyle} value={uK} onChange={(e) => setUK(e.target.value)} />
      </div>

      <div style={{ ...sectionStyle, backgroundColor: '#c8e6c9' }}>
        <h3>Custom FEX Inputs</h3>
        <label>Serum X: </label>
        <input style={inputStyle} value={sX} onChange={(e) => setSX(e.target.value)} /><br />
        <label>Urine X: </label>
        <input style={inputStyle} value={uX} onChange={(e) => setUX(e.target.value)} />
      </div>

      <button style={buttonStyle} onClick={() => toggle("kcr")}>K/Cr Ratio</button>
      {open === "kcr" && (
        <div style={sectionStyle}>
          <p><b>K/Cr Ratio:</b> {kcr ? `${kcr} mmol/mmol` : "—"}</p>
          {kcr && <p><b>Interpretation:</b> {kcrInterpretation}</p>}
        </div>
      )}

      <button style={buttonStyle} onClick={() => toggle("fek")}>Fractional Excretion of K</button>
      {open === "fek" && (
        <div style={sectionStyle}>
          <p><b>FEK:</b> {fek ? `${fek}%` : "—"}</p>
          {fek && <p><b>Interpretation:</b> {fekInterpretation}</p>}
        </div>
      )}

      <button style={buttonStyle} onClick={() => toggle("fex")}>Fractional Excretion (Custom X)</button>
      {open === "fex" && (
        <div style={sectionStyle}>
          <p><b>FEX:</b> {fex ? `${fex}%` : "—"}</p>
        </div>
      )}

      <button style={resetButtonStyle} onClick={resetAll}>Reset All Values</button>

      <div style={{ ...sectionStyle, backgroundColor: '#ffe082' }}>
        <h3>Reference Lab Values</h3>
        <div style={{ marginBottom: '8px', padding: '5px', backgroundColor: '#e1f5fe', borderRadius: '5px' }}>
          <p><b>K/Cr Ratio:</b></p>
          <ul>
            <li><b>&gt;2.5</b> = Renal K⁺ wasting</li>
            <li><b>&lt;2.5</b> = K⁺ conservation</li>
          </ul>
        </div>
        <div style={{ marginBottom: '8px', padding: '5px', backgroundColor: '#c8e6c9', borderRadius: '5px' }}>
          <p><b>FEK:</b></p>
          <ul>
            <li>Normal: <b>4-16%</b></li>
            <li>Wasting: <b>&gt;9.5%</b></li>
            <li>Conservation: <b>&lt;6.4%</b></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default KidneyApp;
