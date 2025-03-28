import { Link } from "@tanstack/react-router";
import { DemoView } from "./Demo";

export function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-b from-indigo-100/20">
      <div className="mx-auto max-w-7xl pb-24 pt-10 sm:pb-32 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:px-8 lg:py-40">
        <div className="px-6 lg:px-0 lg:pt-4">
          <div className="mx-auto max-w-2xl">
            <div className="max-w-lg">
              <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                Build Your Perfect Investment Strategy with Knead
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Create, test, and deploy sophisticated trading algorithms with
                our intuitive block-based builder. Drag, drop, and connect - no
                coding required.
              </p>
              <div className="mt-10 flex items-center gap-x-6">
                <Link
                  to="/signup"
                  className="rounded-md bg-knead-brand px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-knead-brand-hover focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-knead-brand"
                >
                  Get Started
                </Link>
                <Link
                  to="/"
                  className="text-sm font-semibold leading-6 text-gray-900 flex items-center"
                >
                  Watch Demo{" "}
                  <span aria-hidden="true" className="ml-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-20 sm:mt-24 md:mx-auto md:max-w-2xl lg:mx-0 lg:mt-0 lg:w-screen">
          <div
            className="absolute inset-y-0 right-1/2 -z-10 -mr-10 w-[200%] skew-x-[-30deg] bg-white shadow-xl ring-1 ring-gray-900/10 md:-mr-20 lg:-mr-36"
            aria-hidden="true"
          />
          <div className="shadow-lg md:rounded-3xl">
            <div className="bg-knead-brand-hover [clip-path:inset(0)] md:[clip-path:inset(0_round_theme(borderRadius.3xl))]">
              <div
                className="absolute -inset-y-px left-1/2 -z-10 ml-10 w-[200%] skew-x-[-30deg] bg-indigo-100 opacity-20 ring-1 ring-inset ring-white md:ml-20 lg:ml-36"
                aria-hidden="true"
              />
              <div className="relative px-6 pt-8 sm:pt-16 md:pl-16 md:pr-0">
                <div className="mx-auto max-w-2xl md:mx-0 md:max-w-none">
                  <DemoView />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
