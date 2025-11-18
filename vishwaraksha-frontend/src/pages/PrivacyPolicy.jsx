
import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-3xl font-bold mb-6 text-center">Privacy Policy</h1>

      <section className="mb-8">
        <p className="text-gray-600 mb-3">
          We respect your privacy and ensure your personal details (name, contact number, email,
          address, and payment details) are safe and used only for order processing and
          communication.
        </p>
        <p className="text-gray-600 mb-3">
          We do not share your information with any third party, except for shipping and payment
          partners required to complete your purchase.
        </p>
        <p className="text-gray-600 mb-3">
          Our website may use cookies to improve user experience. By using our site, you consent
          to the use of cookies.
        </p>
        <p className="text-gray-600">
          For any concerns regarding your personal data, you may contact us directly.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Data Protection</h2>
        <p className="text-gray-600">
          We use secure payment gateways and encryption technologies to safeguard your information.
          However, while we take every precaution, we cannot guarantee complete data security
          during internet transmission.
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
