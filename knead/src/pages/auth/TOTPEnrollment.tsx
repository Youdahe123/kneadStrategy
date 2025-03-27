import React, { useState } from "react";
import { auth } from "@/services/firebase";
import {
  multiFactor,
  MultiFactorSession,
  TotpMultiFactorGenerator,
} from "firebase/auth";

const TOTPEnrollment: React.FC = () => {
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [enrolled, setEnrolled] = useState(false);

  // 1. Generate TOTP secret for the current user
  const handleGenerateSecret = async () => {
    try {
      if (!auth.currentUser) {
        throw new Error("No current user. Please log in first.");
      }

      // Get a multi-factor session for the user
      const session: MultiFactorSession = await multiFactor(
        auth.currentUser
      ).getSession();

      // Generate the TOTP secret
      const totpSecret = await TotpMultiFactorGenerator.generateSecret(session);
      // Save the secretKey so we can enroll with it
      setSecretKey(totpSecret.secretKey);

      // Convert the provisioning URI to a QR code URL (using a free Google Charts endpoint for demo)
      const encodedURI = encodeURIComponent(totpSecret.provisioningUri);
      const qrLink = `https://chart.googleapis.com/chart?cht=qr&chs=300x300&chl=${encodedURI}`;
      setQrCodeUrl(qrLink);
    } catch (err) {
      console.error("Error generating TOTP secret:", err);
    }
  };

  // 2. Enroll the user with the TOTP secret + user’s 6-digit code
  const handleEnroll = async () => {
    try {
      if (!auth.currentUser) {
        throw new Error("No current user. Please log in first.");
      }

      // Re-create the multi-factor session
      const session: MultiFactorSession = await multiFactor(
        auth.currentUser
      ).getSession();

      // Build the TOTP assertion with the secretKey + user’s 6-digit code
      const totpAssertion = TotpMultiFactorGenerator.assertionForEnrollment(
        secretKey,
        verificationCode
      );

      // Enroll the user with TOTP as a second factor
      await multiFactor(auth.currentUser).enroll(
        totpAssertion,
        "My TOTP Authenticator"
      );
      setEnrolled(true);
      console.log("TOTP enrollment successful!");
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

      {/* Show the QR code + secret once generated */}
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
