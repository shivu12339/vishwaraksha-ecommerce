import React from "react";

const TermsOfService = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-3xl font-bold mb-6 text-center">Terms of Service</h1>

      <section className="mb-8">
        <p className="text-gray-600 mb-4">
          Welcome to our website. By accessing and purchasing from our store, you agree to comply
          with the following terms and conditions:
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>All products are for personal use only and not for resale.</li>
          <li>Prices are subject to change without prior notice.</li>
          <li>
            We reserve the right to cancel or refuse any order due to product unavailability,
            incorrect pricing, or suspected fraudulent activity.
          </li>
          <li>
            By purchasing, you confirm that you have read and understood our policies regarding
            shipping, refunds, and returns.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">Shipping Policy</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>Orders will be shipped within 1–4 business days after payment confirmation.</li>
          <li>Shipping timelines may vary depending on your location.</li>
          <li>Tracking details will be provided once your order has been dispatched.</li>
          <li>
            We are not responsible for delays caused by courier partners, natural calamities, or
            unforeseen circumstances.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">Refund Policy</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>No refunds will be provided once the order is placed and confirmed.</li>
          <li>
            Refunds are only applicable if the product is damaged during delivery or incorrect
            items are received, subject to verification.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Return Policy</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>
            Due to the nature of our herbal products, returns are not accepted once the order is
            placed.
          </li>
          <li>Please ensure you review your order carefully before checkout.</li>
        </ul>
      </section>
    </div>
  );
};

export default TermsOfService;
