import { Disclosure } from '@headlessui/react';
import { ChevronUpIcon } from '@heroicons/react/24/outline';

const faqs = [
  {
    question: "What is Knead?",
    answer: "Knead is a powerful platform that allows you to build, test, and deploy trading strategies without writing code. Our visual builder makes it easy to create sophisticated trading algorithms using a drag-and-drop interface.",
  },
  {
    question: "Do I need coding experience?",
    answer: "No coding experience is required! Knead's visual builder allows you to create complex trading strategies using a simple drag-and-drop interface. However, if you're comfortable with code, you can also write custom strategies using our API.",
  },
  {
    question: "What markets do you support?",
    answer: "Knead supports major stock markets, including US equities, ETFs, and options. We're continuously expanding our market coverage to include more asset classes and exchanges.",
  },
  {
    question: "How does the pricing work?",
    answer: "We offer three tiers: Starter ($29/month), Professional ($99/month), and Enterprise (custom pricing). Each tier includes different features and capabilities. You can start with a free trial to explore our platform.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes, we take security seriously. All data is encrypted in transit and at rest. We use industry-standard security practices and regularly undergo security audits to ensure your data is protected.",
  },
  {
    question: "Can I test my strategies before trading?",
    answer: "Yes! Knead provides comprehensive backtesting capabilities and paper trading functionality. You can test your strategies using historical data and simulate live trading without risking real money.",
  },
];

export function FAQ() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-4xl divide-y divide-gray-900/10">
          <h2 className="text-2xl font-bold leading-10 tracking-tight text-gray-900">Frequently asked questions</h2>
          <dl className="mt-10 space-y-6 divide-y divide-gray-900/10">
            {faqs.map((faq) => (
              <Disclosure as="div" key={faq.question} className="pt-6">
                {({ open }) => (
                  <>
                    <dt>
                      <Disclosure.Button className="flex w-full items-start justify-between text-left text-gray-900">
                        <span className="text-base font-semibold leading-7">{faq.question}</span>
                        <span className="ml-6 flex h-7 items-center">
                          <ChevronUpIcon
                            className={`h-6 w-6 transform ${open ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </span>
                      </Disclosure.Button>
                    </dt>
                    <Disclosure.Panel as="dd" className="mt-2 pr-12">
                      <p className="text-base leading-7 text-gray-600">{faq.answer}</p>
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
} 