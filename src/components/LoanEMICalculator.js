// import React, { useState } from "react";
// import "../assets/css/LoanEMICalculator.css";
// import Swal from "sweetalert2";

// function LoanEMICalculator() {
//   const [loanAmount, setLoanAmount] = useState("");
//   const [interestRate, setInterestRate] = useState("");
//   const [loanTenure, setLoanTenure] = useState("");

//   const [emi, setEmi] = useState(null);
//   const [totalInterest, setTotalInterest] = useState(null);
//   const [error, setError] = useState("");

//   const calculateEMI = () => {
//     const principal = Number(loanAmount);
//     const annualRate = Number(interestRate);
//     const years = Number(loanTenure);

//     // Field-wise validation: pehle jo field galat hai, uska hi message aayega
//     let validationError = null;

//     if (
//       loanAmount === "" ||
//       principal <= 0 ||
//       Number.isNaN(principal) ||
//       !Number.isInteger(principal)
//     ) {
//       validationError = {
//         title: "Invalid Loan Amount!",
//         text: "Please enter a valid Loan Amount (positive whole number).",
//       };
//     } else if (
//       interestRate === "" ||
//       annualRate < 0 ||
//       Number.isNaN(annualRate)
//     ) {
//       validationError = {
//         title: "Invalid Interest Rate!",
//         text: "Please enter a valid Interest Rate (0 or more).",
//       };
//     } else if (
//       loanTenure === "" ||
//       years <= 0 ||
//       Number.isNaN(years) ||
//       !Number.isInteger(years)
//     ) {
//       validationError = {
//         title: "Invalid Loan Tenure!",
//         text: "Please enter a valid Loan Tenure (positive whole number of years).",
//       };
//     }

//     if (validationError) {
//       Swal.fire({
//         icon: "error",
//         title: validationError.title,
//         text: validationError.text,
//         confirmButtonText: "OK",
//         confirmButtonColor: "#0d6efd",
//       });

//       setEmi(null);
//       setTotalInterest(null);
//       return;
//     }

//     const monthlyRate = annualRate / 12 / 100;
//     const months = years * 12;

//     let monthlyEMI;

//     if (monthlyRate === 0) {
//       monthlyEMI = principal / months;
//     } else {
//       const factor = Math.pow(1 + monthlyRate, months);

//       monthlyEMI = (principal * monthlyRate * factor) / (factor - 1);
//     }

//     const totalPayment = monthlyEMI * months;
//     const interest = totalPayment - principal;

//     setEmi(monthlyEMI);
//     setTotalInterest(interest);
//     setError("");
//   };
//   const formatCurrency = (amount) => {
//     return amount.toLocaleString("en-IN", {
//       style: "currency",
//       currency: "INR",
//       maximumFractionDigits: 2,
//     });
//   };

//   return (
//     <div className="container py-5">
//       <div className="emi-calculator mx-auto">
//         {/* Header */}
//         <div className="emi-header text-center mb-4">
//           <div className="emi-icon mx-auto mb-3">₹</div>

//           <h1>Loan EMI Calculator</h1>

//           <p className="text-muted">
//             Calculate your monthly loan payments easily
//           </p>
//         </div>

//         {/* Calculator Card */}
//         <div className="card border-0 shadow-sm rounded-4">
//           <div className="card-body p-4">
//             <h5 className="fw-bold mb-4">Enter Loan Details</h5>

//             <div className="d-flex flex-column gap-3">
//               {/* Loan Amount */}
//               <div className="d-flex flex-column gap-2">
//                 <label htmlFor="loanAmount" className="form-label fw-semibold">
//                   Loan Amount (₹)
//                 </label>

//                 <input
//                   type="number"
//                   min="1"
//                   step="1"
//                   id="loanAmount"
//                   className="form-control form-control-lg"
//                   placeholder="e.g. 500000"
//                   value={loanAmount}
//                   onChange={(e) => setLoanAmount(e.target.value)}
//                 />
//               </div>

//               {/* Interest Rate */}
//               <div className="d-flex flex-column gap-2">
//                 <label
//                   htmlFor="interestRate"
//                   className="form-label fw-semibold"
//                 >
//                   Interest Rate (% per year)
//                 </label>

//                 <input
//                   type="number"
//                   min="0"
//                   step="any"
//                   id="interestRate"
//                   className="form-control form-control-lg"
//                   placeholder="e.g. 10"
//                   value={interestRate}
//                   onChange={(e) => setInterestRate(e.target.value)}
//                 />
//               </div>

//               {/* Loan Tenure */}
//               <div className="d-flex flex-column gap-2">
//                 <label htmlFor="loanTenure" className="form-label fw-semibold">
//                   Loan Tenure (Years)
//                 </label>

//                 <input
//                   type="number"
//                   min="1"
//                   step="1"
//                   id="loanTenure"
//                   className="form-control form-control-lg"
//                   placeholder="e.g. 5"
//                   value={loanTenure}
//                   onChange={(e) => setLoanTenure(e.target.value)}
//                 />
//               </div>

//               {/* Calculate Button */}
//               <button
//                 type="button"
//                 className="btn btn-primary btn-lg w-100 mt-2"
//                 onClick={calculateEMI}
//               >
//                 Calculate EMI
//               </button>

//               {/* Error */}
//               {error && <div className="alert alert-danger mb-0">{error}</div>}

//               {/* Results */}
//               {emi !== null && (
//                 <div className="emi-result mt-3">
//                   <div className="emi-main-result text-center p-4 rounded-3 mb-3">
//                     <p className="mb-2">Your Monthly EMI</p>

//                     <h2 className="mb-0">{formatCurrency(emi)}</h2>
//                   </div>

//                   <div className="d-flex flex-column gap-3">
//                     <div className="result-row d-flex justify-content-between align-items-center">
//                       <span>Total Interest</span>

//                       <strong>{formatCurrency(totalInterest)}</strong>
//                     </div>

//                     <div className="result-row d-flex justify-content-between align-items-center">
//                       <span>Total Payment</span>

//                       <strong>
//                         {formatCurrency(emi * Number(loanTenure) * 12)}
//                       </strong>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         <p className="text-muted text-center small mt-3">
//           This calculator provides an estimated EMI based on the loan details
//           entered.
//         </p>
//       </div>
//     </div>
//   );
// }

// export default LoanEMICalculator;

// import React, { useState } from "react";
// import "../assets/css/LoanEMICalculator.css";
// import Swal from "sweetalert2";

// function LoanEMICalculator() {
//   const [loanAmount, setLoanAmount] = useState("");
//   const [interestRate, setInterestRate] = useState("");
//   const [loanTenure, setLoanTenure] = useState("");

//   const [emi, setEmi] = useState(null);
//   const [totalInterest, setTotalInterest] = useState(null);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const calculateEMI = () => {
//     const principal = Number(loanAmount);
//     const annualRate = Number(interestRate);
//     const years = Number(loanTenure);

//     // Field-wise validation: pehle jo field galat hai, uska hi message aayega
//     let validationError = null;

//     if (
//       loanAmount === "" ||
//       principal <= 0 ||
//       Number.isNaN(principal) ||
//       !Number.isInteger(principal)
//     ) {
//       validationError = {
//         title: "Invalid Loan Amount!",
//         text: "Please enter a valid Loan Amount (positive whole number).",
//       };
//     } else if (
//       interestRate === "" ||
//       annualRate < 0 ||
//       Number.isNaN(annualRate)
//     ) {
//       validationError = {
//         title: "Invalid Interest Rate!",
//         text: "Please enter a valid Interest Rate (0 or more).",
//       };
//     } else if (
//       loanTenure === "" ||
//       years <= 0 ||
//       Number.isNaN(years) ||
//       !Number.isInteger(years)
//     ) {
//       validationError = {
//         title: "Invalid Loan Tenure!",
//         text: "Please enter a valid Loan Tenure (positive whole number of years).",
//       };
//     }

//     if (validationError) {
//       Swal.fire({
//         icon: "error",
//         title: validationError.title,
//         text: validationError.text,
//         confirmButtonText: "OK",
//         confirmButtonColor: "#0d6efd",
//       });

//       setEmi(null);
//       setTotalInterest(null);
//       return;
//     }

//     // Click karte hi loading start, thodi der baad result
//     setLoading(true);

//     setTimeout(() => {
//       const monthlyRate = annualRate / 12 / 100;
//       const months = years * 12;

//       let monthlyEMI;

//       if (monthlyRate === 0) {
//         monthlyEMI = principal / months;
//       } else {
//         const factor = Math.pow(1 + monthlyRate, months);

//         monthlyEMI = (principal * monthlyRate * factor) / (factor - 1);
//       }

//       const totalPayment = monthlyEMI * months;
//       const interest = totalPayment - principal;

//       setEmi(monthlyEMI);
//       setTotalInterest(interest);
//       setError("");
//       setLoading(false);
//     }, 700);
//   };

//   const formatCurrency = (amount) => {
//     return amount.toLocaleString("en-IN", {
//       style: "currency",
//       currency: "INR",
//       maximumFractionDigits: 2,
//     });
//   };

//   return (
//     <div className="container py-5">
//       <div className="emi-calculator mx-auto">
//         {/* Header */}
//         <div className="emi-header text-center mb-4">
//           <div className="emi-icon mx-auto mb-3">₹</div>

//           <h1>Loan EMI Calculator</h1>

//           <p className="text-muted">
//             Calculate your monthly loan payments easily
//           </p>
//         </div>

//         <div className="row g-4 align-items-start">
//           {/* Form card - mobile par full width, laptop par left side */}
//           <div className="col-12 col-lg-6">
//             <div className="card border-0 shadow-sm rounded-4">
//               <div className="card-body p-4">
//                 <h5 className="fw-bold mb-4">Enter Loan Details</h5>

//                 <div className="d-flex flex-column gap-3">
//                   {/* Loan Amount */}
//                   <div className="d-flex flex-column gap-2">
//                     <label
//                       htmlFor="loanAmount"
//                       className="form-label fw-semibold"
//                     >
//                       Loan Amount (₹)
//                     </label>

//                     <input
//                       type="number"
//                       min="1"
//                       step="1"
//                       id="loanAmount"
//                       className="form-control form-control-lg"
//                       placeholder="e.g. 500000"
//                       value={loanAmount}
//                       onChange={(e) => setLoanAmount(e.target.value)}
//                     />
//                   </div>

//                   {/* Interest Rate */}
//                   <div className="d-flex flex-column gap-2">
//                     <label
//                       htmlFor="interestRate"
//                       className="form-label fw-semibold"
//                     >
//                       Interest Rate (% per year)
//                     </label>

//                     <input
//                       type="number"
//                       min="0"
//                       step="any"
//                       id="interestRate"
//                       className="form-control form-control-lg"
//                       placeholder="e.g. 10"
//                       value={interestRate}
//                       onChange={(e) => setInterestRate(e.target.value)}
//                     />
//                   </div>

//                   {/* Loan Tenure */}
//                   <div className="d-flex flex-column gap-2">
//                     <label
//                       htmlFor="loanTenure"
//                       className="form-label fw-semibold"
//                     >
//                       Loan Tenure (Years)
//                     </label>

//                     <input
//                       type="number"
//                       min="1"
//                       step="1"
//                       id="loanTenure"
//                       className="form-control form-control-lg"
//                       placeholder="e.g. 5"
//                       value={loanTenure}
//                       onChange={(e) => setLoanTenure(e.target.value)}
//                     />
//                   </div>

//                   {/* Calculate Button */}
//                   <button
//                     type="button"
//                     className="btn btn-primary btn-lg w-100 mt-2"
//                     onClick={calculateEMI}
//                     disabled={loading}
//                   >
//                     {loading ? (
//                       <>
//                         <span
//                           className="spinner-border spinner-border-sm me-2"
//                           role="status"
//                           aria-hidden="true"
//                         ></span>
//                         Calculating...
//                       </>
//                     ) : (
//                       "Calculate EMI"
//                     )}
//                   </button>

//                   {/* Loading line - button ke niche */}
//                   {loading && (
//                     <p className="text-center text-muted small mb-0">
//                       Please wait, we are calculating your EMI...
//                     </p>
//                   )}

//                   {/* Error */}
//                   {error && (
//                     <div className="alert alert-danger mb-0">{error}</div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Result - mobile par niche, laptop par right side */}
//           <div className="col-12 col-lg-6">
//             {emi !== null ? (
//               <div className="card border-0 shadow-sm rounded-4">
//                 <div className="card-body p-4">
//                   <div className="emi-result">
//                     <div className="emi-main-result text-center p-4 rounded-3 mb-3">
//                       <p className="mb-2">Your Monthly EMI</p>

//                       <h2 className="mb-0">{formatCurrency(emi)}</h2>
//                     </div>

//                     <div className="d-flex flex-column gap-3">
//                       <div className="result-row d-flex justify-content-between align-items-center">
//                         <span>Total Interest</span>

//                         <strong>{formatCurrency(totalInterest)}</strong>
//                       </div>

//                       <div className="result-row d-flex justify-content-between align-items-center">
//                         <span>Total Payment</span>

//                         <strong>
//                           {formatCurrency(emi * Number(loanTenure) * 12)}
//                         </strong>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <div className="emi-result-placeholder d-none d-lg-block">
//                 <p className="mb-1 fw-semibold">
//                   Your EMI details will appear here
//                 </p>

//                 <p className="mb-0 small">
//                   Enter the loan amount, interest rate and tenure, then click
//                   Calculate EMI.
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>

//         <p className="text-muted text-center small mt-3">
//           This calculator provides an estimated EMI based on the loan details
//           entered.
//         </p>
//       </div>
//     </div>
//   );
// }

// export default LoanEMICalculator;


import React, { useState } from "react";
import "../assets/css/LoanEMICalculator.css";
import Swal from "sweetalert2";

function LoanEMICalculator() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [loanTenure, setLoanTenure] = useState("");

  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Kaun sa field galat hai - usko red dikhane ke liye
  const [invalid, setInvalid] = useState({
    loanAmount: false,
    interestRate: false,
    loanTenure: false,
  });

  const calculateEMI = () => {
    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(loanTenure);

    const isAmountInvalid =
      loanAmount === "" ||
      principal <= 0 ||
      Number.isNaN(principal) ||
      !Number.isInteger(principal);

    const isRateInvalid =
      interestRate === "" || annualRate < 0 || Number.isNaN(annualRate);

    const isTenureInvalid =
      loanTenure === "" ||
      years <= 0 ||
      Number.isNaN(years) ||
      !Number.isInteger(years);

    // Jo bhi field galat hai, sab red ho jayengi
    setInvalid({
      loanAmount: isAmountInvalid,
      interestRate: isRateInvalid,
      loanTenure: isTenureInvalid,
    });

    // Field-wise validation: pehle jo field galat hai, uska hi message aayega
    let validationError = null;

    if (isAmountInvalid) {
      validationError = {
        title: "Invalid Loan Amount!",
        text: "Please enter a valid Loan Amount (positive whole number).",
      };
    } else if (isRateInvalid) {
      validationError = {
        title: "Invalid Interest Rate!",
        text: "Please enter a valid Interest Rate (0 or more).",
      };
    } else if (isTenureInvalid) {
      validationError = {
        title: "Invalid Loan Tenure!",
        text: "Please enter a valid Loan Tenure (positive whole number of years).",
      };
    }

    if (validationError) {
      Swal.fire({
        icon: "error",
        title: validationError.title,
        text: validationError.text,
        confirmButtonText: "OK",
        confirmButtonColor: "#0d6efd",
      });

      setEmi(null);
      setTotalInterest(null);
      return;
    }

    // Click karte hi loading start, thodi der baad result
    setLoading(true);

    setTimeout(() => {
      const monthlyRate = annualRate / 12 / 100;
      const months = years * 12;

      let monthlyEMI;

      if (monthlyRate === 0) {
        monthlyEMI = principal / months;
      } else {
        const factor = Math.pow(1 + monthlyRate, months);

        monthlyEMI = (principal * monthlyRate * factor) / (factor - 1);
      }

      const totalPayment = monthlyEMI * months;
      const interest = totalPayment - principal;

      setEmi(monthlyEMI);
      setTotalInterest(interest);
      setError("");
      setLoading(false);
    }, 700);
  };

  const formatCurrency = (amount) => {
    return amount.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });
  };

  return (
    <div className="container py-5">
      <div className="emi-calculator mx-auto">
        {/* Header */}
        <div className="emi-header text-center mb-4">
          <div className="emi-icon mx-auto mb-3">₹</div>

          <h1>Loan EMI Calculator</h1>

          <p className="text-muted">
            Calculate your monthly loan payments easily
          </p>
        </div>

        <div className="row g-4 align-items-start">
          {/* Form card - mobile par full width, laptop par left side */}
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4">Enter Loan Details</h5>

                <div className="d-flex flex-column gap-3">
                  {/* Loan Amount */}
                  <div className="d-flex flex-column gap-2">
                    <label
                      htmlFor="loanAmount"
                      className={`form-label fw-semibold ${
                        invalid.loanAmount ? "field-invalid-label" : ""
                      }`}
                    >
                      Loan Amount (₹)
                    </label>

                    <input
                      type="number"
                      min="1"
                      step="1"
                      id="loanAmount"
                      className={`form-control form-control-lg ${
                        invalid.loanAmount ? "is-invalid" : ""
                      }`}
                      placeholder="e.g. 500000"
                      value={loanAmount}
                      onChange={(e) => {
                        setLoanAmount(e.target.value);
                        setInvalid((prev) => ({ ...prev, loanAmount: false }));
                      }}
                    />

                    {invalid.loanAmount && (
                      <div className="field-invalid-text">
                        Please enter a valid loan amount.
                      </div>
                    )}
                  </div>

                  {/* Interest Rate */}
                  <div className="d-flex flex-column gap-2">
                    <label
                      htmlFor="interestRate"
                      className={`form-label fw-semibold ${
                        invalid.interestRate ? "field-invalid-label" : ""
                      }`}
                    >
                      Interest Rate (% per year)
                    </label>

                    <input
                      type="number"
                      min="0"
                      step="any"
                      id="interestRate"
                      className={`form-control form-control-lg ${
                        invalid.interestRate ? "is-invalid" : ""
                      }`}
                      placeholder="e.g. 10"
                      value={interestRate}
                      onChange={(e) => {
                        setInterestRate(e.target.value);
                        setInvalid((prev) => ({
                          ...prev,
                          interestRate: false,
                        }));
                      }}
                    />

                    {invalid.interestRate && (
                      <div className="field-invalid-text">
                        Please enter a valid interest rate.
                      </div>
                    )}
                  </div>

                  {/* Loan Tenure */}
                  <div className="d-flex flex-column gap-2">
                    <label
                      htmlFor="loanTenure"
                      className={`form-label fw-semibold ${
                        invalid.loanTenure ? "field-invalid-label" : ""
                      }`}
                    >
                      Loan Tenure (Years)
                    </label>

                    <input
                      type="number"
                      min="1"
                      step="1"
                      id="loanTenure"
                      className={`form-control form-control-lg ${
                        invalid.loanTenure ? "is-invalid" : ""
                      }`}
                      placeholder="e.g. 5"
                      value={loanTenure}
                      onChange={(e) => {
                        setLoanTenure(e.target.value);
                        setInvalid((prev) => ({ ...prev, loanTenure: false }));
                      }}
                    />

                    {invalid.loanTenure && (
                      <div className="field-invalid-text">
                        Please enter a valid loan tenure.
                      </div>
                    )}
                  </div>

                  {/* Calculate Button */}
                  <button
                    type="button"
                    className="btn btn-primary btn-lg w-100 mt-2"
                    onClick={calculateEMI}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Calculating...
                      </>
                    ) : (
                      "Calculate EMI"
                    )}
                  </button>

                  {/* Loading line - button ke niche */}
                  {loading && (
                    <p className="text-center text-muted small mb-0">
                      Please wait, we are calculating your EMI...
                    </p>
                  )}

                  {/* Error */}
                  {error && (
                    <div className="alert alert-danger mb-0">{error}</div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Result - mobile par niche, laptop par right side */}
          <div className="col-12 col-lg-6">
            {emi !== null ? (
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <div className="emi-result">
                    <div className="emi-main-result text-center p-4 rounded-3 mb-3">
                      <p className="mb-2">Your Monthly EMI</p>

                      <h2 className="mb-0">{formatCurrency(emi)}</h2>
                    </div>

                    <div className="d-flex flex-column gap-3">
                      <div className="result-row d-flex justify-content-between align-items-center">
                        <span>Total Interest</span>

                        <strong>{formatCurrency(totalInterest)}</strong>
                      </div>

                      <div className="result-row d-flex justify-content-between align-items-center">
                        <span>Total Payment</span>

                        <strong>
                          {formatCurrency(emi * Number(loanTenure) * 12)}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="emi-result-placeholder d-none d-lg-block">
                <p className="mb-1 fw-semibold">
                  Your EMI details will appear here
                </p>

                <p className="mb-0 small">
                  Enter the loan amount, interest rate and tenure, then click
                  Calculate EMI.
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="text-muted text-center small mt-3">
          This calculator provides an estimated EMI based on the loan details
          entered.
        </p>
      </div>
    </div>
  );
}

export default LoanEMICalculator;
