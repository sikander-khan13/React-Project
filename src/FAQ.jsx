import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How do the courses work?",
    answer:
      "Each course contains structured lessons with videos and exercises.",
  },

  {
    question: "Can I track my progress?",
    answer: "Yes, you can track course completion using the progress bar.",
  },

  {
    question: "Are the courses beginner friendly?",
    answer: "Yes, the courses are designed from beginner to advanced level.",
  },
];

function FAQ() {
  const [open, setOpen] = useState(null);

  function toggle(i) {
    setOpen(open === i ? null : i);
  }

  return (
    <section className="max-w-4xl mx-auto py-20 px-4">
      <h2 className="text-3xl font-bold mb-10 text-center">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="border rounded-lg p-4 cursor-pointer"
            onClick={() => toggle(i)}
          >
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">{faq.question}</h3>

              <ChevronDown
                className={`transition ${open === i ? "rotate-180" : ""}`}
              />
            </div>

            {open === i && (
              <p className="mt-3 text-gray-600 dark:text-gray-300">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
