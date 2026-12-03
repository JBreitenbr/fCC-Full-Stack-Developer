const { useState, useEffect, useRef } = React;

export const OTPGenerator = () => {
  const [otp, setOtp] = useState("Click 'Generate OTP' to get a code");
  const [timer, setTimer] = useState(0);
  const [isDisabled, setIsDisabled] = useState(false);
  const intervalRef = useRef(null);

  const generateOtp = () => { 
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setOtp(newOtp);
    setTimer(5); // Start at 5 seconds
    setIsDisabled(true);

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setIsDisabled(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="container">
      <h1 id="otp-title">OTP Generator</h1>
      <h2 id="otp-display">{otp}</h2>
      
      {/* 
          Criterion 13: This p element updates every second 
          while timer > 0 to show the remaining time.
      */}
      <p id="otp-timer" aria-live="assertive"> 
        {timer > 0 
          ? `Expires in: ${timer} seconds` 
          : otp.length === 6 
            ? "OTP expired. Click the button to generate a new OTP." 
            : ""
        }
      </p>

      <button 
        id="generate-otp-button" 
        onClick={generateOtp} 
        disabled={isDisabled}
      >
        Generate OTP
      </button>
    </div>
  );
};

export default OTPGenerator;


