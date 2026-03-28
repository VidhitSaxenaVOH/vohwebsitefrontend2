import Link from "next/link";

export const metadata = {
  title: "Thank You - VOH Network",
  description: "Thank you for reaching out to Voice of Healthcare.",
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-[#EBF2F3] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-sm p-12 max-w-lg w-full text-center">
        <div className="w-16 h-16 bg-[#00A7B5]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-[#00A7B5]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1
          className="text-3xl font-bold text-[#1a1a1a] mb-3"
          style={{ fontFamily: "var(--font-poppins)" }}
        >
          Thank You!
        </h1>

        <p
          className="text-gray-500 text-base mb-8 leading-relaxed"
          style={{ fontFamily: "var(--font-ibm)" }}
        >
          Thank you for filling out the form. We've received your details and
          our team will get back to you shortly.
        </p>

        <Link
          href="/"
          className="inline-block bg-[#00A7B5] text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-[#008f9c] transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
