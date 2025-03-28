import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote:
      "Knead has transformed how I approach algorithmic trading. The visual block builder makes it incredibly easy to create and test strategies without writing a single line of code.",
    author: {
      name: "Sarah Chen",
      role: "Professional Trader",
      imageUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
  },
  {
    id: 2,
    quote:
      "The block-based approach and backtesting capabilities have helped me optimize my trading strategies significantly. It's like having a professional trading team at your fingertips.",
    author: {
      name: "Michael Rodriguez",
      role: "Hedge Fund Manager",
      imageUrl:
        "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
  },
  {
    id: 3,
    quote:
      "As someone who was new to algorithmic trading, Knead's intuitive block interface and comprehensive documentation made it easy to get started. I can just drag and drop my strategy together!",
    author: {
      name: "Emily Thompson",
      role: "Retail Investor",
      imageUrl:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
  },
];

export function Testimonials() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-lg font-semibold leading-8 tracking-tight text-primary">
            Testimonials
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Loved by traders worldwide
          </p>
        </div>
        <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
          <div className="-mt-8 grid grid-cols-1 gap-8 sm:mt-0 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex flex-col justify-between bg-white p-8 ring-1 ring-gray-200 rounded-2xl"
              >
                <div className="flex gap-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 flex-none text-yellow-400"
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-6 text-lg leading-8 text-gray-900">
                  "{testimonial.quote}"
                </blockquote>
                <div className="mt-8 flex items-center gap-x-4">
                  <img
                    className="h-12 w-12 rounded-full bg-gray-50"
                    src={testimonial.author.imageUrl}
                    alt=""
                  />
                  <div>
                    <div className="font-semibold">
                      {testimonial.author.name}
                    </div>
                    <div className="text-sm leading-6 text-gray-600">
                      {testimonial.author.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
