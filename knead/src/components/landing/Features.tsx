import { ChartBarIcon, CursorArrowRaysIcon, ShieldCheckIcon, SparklesIcon } from '@heroicons/react/24/outline';

const features = [
  {
    name: 'Visual Strategy Builder',
    description: 'Build complex trading strategies using our intuitive drag-and-drop interface. No coding required.',
    icon: CursorArrowRaysIcon,
  },
  {
    name: 'Advanced Analytics',
    description: 'Get detailed insights into your strategy performance with comprehensive backtesting and analytics.',
    icon: ChartBarIcon,
  },
  {
    name: 'Risk Management',
    description: 'Built-in risk management tools to protect your investments and optimize your portfolio.',
    icon: ShieldCheckIcon,
  },
  {
    name: 'AI-Powered Insights',
    description: 'Leverage machine learning to identify market patterns and optimize your trading strategies.',
    icon: SparklesIcon,
  },
];

export function Features() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-600">Build Better Strategies</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything you need to create successful trading strategies
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            From beginners to professional traders, Knead provides the tools and insights you need to build and deploy successful trading strategies.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <feature.icon className="h-5 w-5 flex-none text-indigo-600" aria-hidden="true" />
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
} 