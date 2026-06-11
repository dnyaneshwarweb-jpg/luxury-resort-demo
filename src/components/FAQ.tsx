export default function FAQ() {
  const faqs = [
    "What time is check-in and check-out?",
    "Do you provide airport transfers?",
    "Are pets allowed at the resort?",
    "Do you offer event and wedding packages?",
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-14">
          <p className="gold-text uppercase tracking-[3px]">
            FAQ
          </p>

          <h2 className="text-5xl font-bold">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq}
              className="border border-gray-200 rounded-2xl p-6"
            >
              <h3 className="font-semibold text-lg">
                {faq}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}