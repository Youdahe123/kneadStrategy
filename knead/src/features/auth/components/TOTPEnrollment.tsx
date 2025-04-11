import React, { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";

const TOTPEnrollment: React.FC = () => {
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [enrolled, setEnrolled] = useState(false);
  const { user } = useAuth0();

  // 1. Generate TOTP secret for the current user
  const handleGenerateSecret = async () => {
    try {
      if (!user) {
        throw new Error("No current user. Please log in first.");
      }

      // TODO: Implement TOTP enrollment with Auth0
      console.log("TOTP enrollment not yet implemented with Auth0");
    } catch (err) {
      console.error("Error generating TOTP secret:", err);
    }
  };

  // 2. Enroll the user with the TOTP secret + user's 6-digit code
  const handleEnroll = async () => {
    try {
      if (!user) {
        throw new Error("No current user. Please log in first.");
      }

      // TODO: Implement TOTP verification with Auth0
      console.log("TOTP verification not yet implemented with Auth0");
      setEnrolled(true);
    } catch (err) {
      console.error("Error enrolling TOTP factor:", err);
    }
  };

  return (
    <div style={{ margin: "2rem" }}>
      <h2>TOTP Enrollment</h2>
      {!enrolled && !qrCodeUrl && (
        <button onClick={handleGenerateSecret}>Generate TOTP Secret</button>
      )}

      {qrCodeUrl && !enrolled && (
        <div style={{ marginTop: "1rem" }}>
          <img src={qrCodeUrl} alt="TOTP QR Code" />
          <p>Secret Key: {secretKey}</p>
          <p>
            Scan this QR code with your authenticator app (Google Auth, Authy,
            etc.).
          </p>

          <input
            type="text"
            placeholder="Enter the 6-digit TOTP code"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value)}
          />
          <button onClick={handleEnroll}>Enroll TOTP</button>
        </div>
      )}

      {enrolled && <p style={{ color: "green" }}>TOTP enrollment complete!</p>}
    </div>
  );
};

export default TOTPEnrollment;
