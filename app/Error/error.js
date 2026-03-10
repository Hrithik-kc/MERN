// Without ErrorBoundary:
// One error → Entire app blank screen ❌
// With ErrorBoundary:
// One component fails → Only that section shows fallback UI ✅

// steps to use this:
// npm install react-error-boundary


// For Next.js App Router:
// ✔ Use built-in error.js for page-level
// ✔ Use react-error-boundary for risky components inside page
// That’s the best structure.

// app/
//   dashboard/
//     page.jsx
//     error.js   <-- Page crash protection
// components/
//   ErrorBoundaryWrapper.jsx  <-- For risky components


// Only create error.js inside a folder if:
// That page needs special UI
// That page needs custom logging
// That page is critical (like checkout/payment)
// Example:
// app/
//   error.js
//   dashboard/
//     page.jsx
//     error.js   <-- special dashboard error UI
// If dashboard crashes → dashboard error shows
// If other page crashes → global error shows

// app/error.js
"use client";

export default function GlobalError({ error, reset }) {
  return (
    <div className="p-6 text-center">
      <h2 className="text-xl font-bold">Something went wrong 🚨</h2>
      <p>{error.message}</p>
      <button
        onClick={() => reset()}
        className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
      >
        Try Again
      </button>
    </div>
  );
}
// error.js is invoked automatically whenever an error is thrown during rendering or data fetching.

// A skeleton loader is a placeholder UI element shaped like the content it represents.
// Example: Grey bars for text, grey boxes for images
// While the API request is pending, skeleton placeholders are displayed
// Once the data loads, actual content replaces placeholders