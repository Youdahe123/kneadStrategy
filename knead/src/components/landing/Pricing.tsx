import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    id: "tier-starter",
    href: "/signup",
    price: { monthly: "$29" },
    description:
      "Perfect for individual traders getting started with algorithmic trading.",
    features: [
      "Basic strategy builder",
      "Real-time market data",
      "Paper trading",
      "Basic analytics",
      "Email support",
    ],
    featured: false,
  },
  {
    name: "Professional",
    id: "tier-professional",
    href: "/signup",
    price: { monthly: "$99" },
    description: "Advanced features for serious traders and small teams.",
    features: [
      "Advanced strategy builder",
      "Real-time market data",
      "Paper trading",
      "Advanced analytics",
      "Priority support",
      "API access",
      "Custom indicators",
      "Backtesting",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    id: "tier-enterprise",
    href: "/contact",
    price: { monthly: "Custom" },
    description: "Custom solutions for large organizations and trading firms.",
    features: [
      "Everything in Professional",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantees",
      "Custom features",
      "Team management",
      "Advanced security",
      "On-premise deployment",
    ],
    featured: false,
  },
];

export function Pricing() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-knead-brand">
            Pricing
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Choose the right plan for your trading needs
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Start with our free trial and upgrade as you grow. All plans include
            core features to help you build and test your trading strategies.
          </p>
        </div>
        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8 xl:gap-x-12">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-3xl bg-white p-8 ring-1 ring-gray-200 xl:p-10 ${
                tier.featured ? "ring-2 ring-knead-brand" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-x-4">
                  <h3
                    className={`text-lg font-semibold leading-8 ${
                      tier.featured ? "text-knead-brand" : "text-gray-900"
                    }`}
                  >
                    {tier.name}
                  </h3>
                  {tier.featured && (
                    <span className="rounded-full bg-indigo-600/10 px-2.5 py-1 text-xs font-semibold leading-5 text-knead-brand">
                      Most popular
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm leading-6 text-gray-600">
                  {tier.description}
                </p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-gray-900">
                    {tier.price.monthly}
                  </span>
                  <span className="text-sm font-semibold leading-6 text-gray-600">
                    /month
                  </span>
                </p>
                <ul
                  role="list"
                  className="mt-8 space-y-3 text-sm leading-6 text-gray-600"
                >
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-x-3">
                      <Check
                        className="h-6 w-5 flex-none text-knead-brand"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={tier.href}
                className={`mt-8 block rounded-md px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-offset-2 ${
                  tier.featured
                    ? "bg-knead-brand text-white shadow-sm hover:knead-brand-hover focus-visible:outline-indigo-600"
                    : "bg-white text-knead-brand ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300"
                }`}
              >
                Get started
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
