import React from "react";

const About = () => (
  <main className="max-w-3xl mx-auto px-4 py-16">
    <h1 className="text-4xl font-bold mb-4">About InSuccess</h1>
    <p className="text-lg text-gray-700 mb-6">
      InSuccess is dedicated to helping Canadians reduce financial stress, overcome debt, and build lasting financial security. Our platform blends technology, education, and expert guidance to make debt management accessible, transparent, and actionable for everyone.
    </p>
    <section className="mb-6">
      <h2 className="text-2xl font-semibold mb-2">Our Mission</h2>
      <p className="text-gray-700">
        We empower individuals and families to regain control of their finances by providing practical tools, clear advice, and personalized solutions. Whether you’re facing credit card balances, loans, or overdue payments, our resources are designed to help you chart a path to debt-free living.
      </p>
    </section>
    <section className="mb-6">
      <h2 className="text-2xl font-semibold mb-2">What We Offer</h2>
      <ul className="list-disc pl-6 text-gray-700">
        <li>Interactive calculators to estimate and compare debt repayment options</li>
        <li>Educational content written for real-life financial challenges</li>
        <li>Clear explanations of consumer proposals, debt consolidation, and paying in full</li>
        <li>Links to licensed professionals and additional resources if needed</li>
      </ul>
    </section>
    <section>
      <h2 className="text-2xl font-semibold mb-2">Our Commitment</h2>
      <p className="text-gray-700">
        We believe that debt should never be a barrier to a better future. Our goal is to provide honest guidance, user-friendly tools, and support every step of the way—so you can make confident choices and achieve your financial goals.
      </p>
    </section>
    <hr className="my-8" />
    <p className="text-sm text-gray-500">
      <strong>Note:</strong> This site is for educational purposes and does not constitute financial advice. Please consult a licensed professional for personalized guidance.
    </p>
  </main>
);

export default About;
