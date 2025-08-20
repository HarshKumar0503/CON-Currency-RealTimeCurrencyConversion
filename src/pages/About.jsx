import React from "react";

function About() {
  return (
    <main className="flex justify-center items-center min-h-[80vh] px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl text-center">
        <h1 className="text-2xl font-bold text-indigo-600 mb-4">
          About CON-Currency
        </h1>
        <p className="text-gray-700 leading-relaxed">
          <strong>CON-Currency</strong> is a real-time currency converter powered by
          the <strong>Frankfurter API</strong>, which uses{" "}
          <strong>European Central Bank (ECB)</strong> exchange rates.
          <br />
          The rates are refreshed daily with a margin of one day, ensuring
          reliable and accurate conversions for travel, shopping, or financial
          needs.
        </p>
      </div>
    </main>
  );
}

export default About;
