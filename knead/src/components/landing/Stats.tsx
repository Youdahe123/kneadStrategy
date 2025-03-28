const stats = [
  { id: 1, name: "Active Traders", value: "10,000+" },
  { id: 2, name: "Strategies Created", value: "50,000+" },
  { id: 3, name: "Trading Volume", value: "$1B+" },
  { id: 4, name: "Success Rate", value: "95%" },
];

export function Stats() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-none">
          <div className="text-center">
            <h2 className="text-base font-semibold leading-7 text-knead-brand">
              Trusted by Traders
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to build successful trading strategies
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Join thousands of traders who are already using Knead to build and
              deploy their trading strategies.
            </p>
          </div>
          <dl className="mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.id} className="flex flex-col bg-gray-400/5 p-8">
                <dt className="text-sm leading-6 text-gray-600">{stat.name}</dt>
                <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
