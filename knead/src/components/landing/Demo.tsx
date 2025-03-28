import { useState } from "react";
import { Clock, TrendingUp, ArrowUp, Plus, Blocks } from "lucide-react";

export function DemoView() {
  const [activeTab, setActiveTab] = useState("builder");

  return (
    <div className="w-screen overflow-hidden rounded-tl-xl bg-gray-900">
      {/* Tabs */}
      <div className="flex bg-gray-800/40 ring-1 ring-white/5">
        <div className="-mb-px flex text-sm font-medium leading-6 text-gray-400">
          <button
            className={`px-4 py-2 ${
              activeTab === "builder"
                ? "border-r border-b-white/10 border-r-white/10 bg-white/5 text-white"
                : "border-r border-gray-600/10 hover:text-gray-300"
            }`}
            onClick={() => setActiveTab("builder")}
          >
            Strategy Builder
          </button>
          <button
            className={`px-4 py-2 ${
              activeTab === "library"
                ? "border-x border-b-white/10 border-x-white/10 bg-white/5 text-white"
                : "border-r border-gray-600/10 hover:text-gray-300"
            }`}
            onClick={() => setActiveTab("library")}
          >
            Block Library
          </button>
        </div>
      </div>

      {/* Tab Content Container - Fixed height */}
      <div className="bg-gray-50/5 h-[645px] overflow-hidden">
        {/* Strategy Builder Content */}
        {activeTab === "builder" && (
          <div className="px-6 pt-6 pb-14">
            {/* Strategy title and description */}
            <div className="mb-8">
              <div className="flex items-center text-white text-base font-medium mb-1">
                <Clock size={16} className="mr-2 text-indigo-400" />
                Moving Average Crossover Strategy
              </div>
              <p className="text-gray-400 text-sm max-w-md">
                A simple strategy that buys when price moves above its average
                and sells when it falls below.
              </p>
            </div>

            <div className="space-y-6">
              {/* Block 1 - Trigger with visual flow indicator */}
              <div className="relative">
                {/* Left side vertical line */}
                <div className="absolute left-[7px] top-[25px] bottom-[-20px] w-0.5 bg-indigo-500/50" />

                {/* WHEN indicator */}
                <div className="flex items-center mb-3">
                  <div className="w-3.5 h-3.5 rounded-full bg-indigo-500 mr-2 z-10"></div>
                  <span className="text-white text-xs font-medium uppercase tracking-wider">
                    When
                  </span>
                </div>

                {/* Condition block - with drag handle */}
                <div className="ml-5">
                  <div className="bg-indigo-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md group cursor-move border border-indigo-500/20 hover:border-indigo-400/40 transition-colors">
                    <div className="flex flex-col mr-2 -ml-1">
                      <div className="flex space-x-0.5 mb-0.5">
                        <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                      </div>
                      <div className="flex space-x-0.5">
                        <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                      </div>
                    </div>
                    Price crosses above
                    <span className="ml-2 bg-indigo-800 py-1 px-2 rounded text-xs">
                      MA(50)
                    </span>
                  </div>

                  {/* Action block - with drag handle */}
                  <div className="mt-3 bg-emerald-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move ml-6 group border border-emerald-500/20 hover:border-emerald-400/40 transition-colors">
                    <div className="flex flex-col mr-2 -ml-1">
                      <div className="flex space-x-0.5 mb-0.5">
                        <div className="w-1 h-1 rounded-full bg-emerald-300/40"></div>
                        <div className="w-1 h-1 rounded-full bg-emerald-300/40"></div>
                      </div>
                      <div className="flex space-x-0.5">
                        <div className="w-1 h-1 rounded-full bg-emerald-300/40"></div>
                        <div className="w-1 h-1 rounded-full bg-emerald-300/40"></div>
                      </div>
                    </div>
                    <span className="text-xs text-emerald-300 mr-2 uppercase tracking-wider">
                      Action:
                    </span>
                    Buy
                    <span className="ml-2 bg-emerald-800 py-1 px-2 rounded text-xs">
                      100 Shares
                    </span>
                  </div>
                </div>
              </div>

              {/* Block 2 - Trigger */}
              <div className="relative">
                {/* Left side vertical line */}
                <div className="absolute left-[7px] top-[25px] bottom-[-20px] w-0.5 bg-indigo-500/50" />

                {/* WHEN indicator */}
                <div className="flex items-center mb-3">
                  <div className="w-3.5 h-3.5 rounded-full bg-indigo-500 mr-2 z-10"></div>
                  <span className="text-white text-xs font-medium uppercase tracking-wider">
                    When
                  </span>
                </div>

                {/* Condition block - with drag handle */}
                <div className="ml-5">
                  <div className="bg-indigo-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md group cursor-move border border-indigo-500/20 hover:border-indigo-400/40 transition-colors">
                    <div className="flex flex-col mr-2 -ml-1">
                      <div className="flex space-x-0.5 mb-0.5">
                        <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                      </div>
                      <div className="flex space-x-0.5">
                        <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                      </div>
                    </div>
                    Price crosses below
                    <span className="ml-2 bg-indigo-800 py-1 px-2 rounded text-xs">
                      MA(50)
                    </span>
                  </div>

                  {/* Action block - with drag handle */}
                  <div className="mt-3 bg-rose-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move ml-6 group border border-rose-500/20 hover:border-rose-400/40 transition-colors">
                    <div className="flex flex-col mr-2 -ml-1">
                      <div className="flex space-x-0.5 mb-0.5">
                        <div className="w-1 h-1 rounded-full bg-rose-300/40"></div>
                        <div className="w-1 h-1 rounded-full bg-rose-300/40"></div>
                      </div>
                      <div className="flex space-x-0.5">
                        <div className="w-1 h-1 rounded-full bg-rose-300/40"></div>
                        <div className="w-1 h-1 rounded-full bg-rose-300/40"></div>
                      </div>
                    </div>
                    <span className="text-xs text-rose-300 mr-2 uppercase tracking-wider">
                      Action:
                    </span>
                    Sell
                    <span className="ml-2 bg-rose-800 py-1 px-2 rounded text-xs">
                      All Shares
                    </span>
                  </div>
                </div>
              </div>

              {/* Add Block Area */}
              <div className="border-2 flex border-dashed border-gray-700/30 rounded-lg p-3 text-left text-gray-500 text-xs mt-6 cursor-pointer hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-colors max-w-md">
                <Plus size={16} className="mr-2 text-gray-400" />
                Drag and drop blocks to add more rules
              </div>

              {/* Backtest Results */}
              <div className="mt-6 pt-4 border-t border-gray-800/50">
                <div className="flex items-center text-white text-sm font-medium mb-4">
                  <TrendingUp size={16} className="text-emerald-400 mr-2" />
                  Backtest Results (Last 12 Months)
                </div>

                <div>
                  <div className="text-gray-400 text-xs mb-1">Return</div>
                  <div className="text-emerald-400 font-medium flex items-center text-lg">
                    <ArrowUp size={18} className="mr-1" />
                    15.7%
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Block Library Content */}
        {activeTab === "library" && (
          <div className="px-6 pt-6 pb-14">
            <div className="mb-6">
              <h3 className="text-white text-base font-medium mb-2 flex items-center">
                <Blocks size={16} className="mr-2 text-indigo-400" />
                Block Library
              </h3>
              <p className="text-gray-400 text-sm">
                Drag blocks into your strategy to build complex trading rules.
              </p>
            </div>

            {/* Two-column layout for block categories */}
            <div className="flex flex-col md:flex-row gap-6">
              {/* Left Column: Price Triggers and Technical Indicators */}
              <div>
                {/* Price Triggers */}
                <div className="mb-8">
                  <h4 className="text-gray-300 text-xs font-medium uppercase tracking-wider mb-3 flex items-center">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></div>
                    Price Triggers
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-indigo-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-indigo-500/20 hover:border-indigo-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        </div>
                      </div>
                      Price crosses above
                    </div>

                    <div className="bg-indigo-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-indigo-500/20 hover:border-indigo-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        </div>
                      </div>
                      Price crosses below
                    </div>

                    <div className="bg-indigo-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-indigo-500/20 hover:border-indigo-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        </div>
                      </div>
                      Price between range
                    </div>

                    <div className="bg-indigo-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-indigo-500/20 hover:border-indigo-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-indigo-300/40"></div>
                        </div>
                      </div>
                      Percent change
                    </div>
                  </div>
                </div>

                {/* Technical Indicators */}
                <div className="mb-8">
                  <h4 className="text-gray-300 text-xs font-medium uppercase tracking-wider mb-3 flex items-center">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                    Technical Indicators
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-purple-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-purple-500/20 hover:border-purple-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                        </div>
                      </div>
                      RSI condition
                    </div>

                    <div className="bg-purple-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-purple-500/20 hover:border-purple-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                        </div>
                      </div>
                      MACD signal
                    </div>

                    <div className="bg-purple-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-purple-500/20 hover:border-purple-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                        </div>
                      </div>
                      Bollinger Bands
                    </div>

                    <div className="bg-purple-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-purple-500/20 hover:border-purple-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-purple-300/40"></div>
                        </div>
                      </div>
                      Stochastic Oscillator
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Volume Analysis and Trade Actions */}
              <div className="ml-20">
                {/* Volume Analysis */}
                <div className="mb-8">
                  <h4 className="text-gray-300 text-xs font-medium uppercase tracking-wider mb-3 flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    Volume Analysis
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-blue-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-blue-500/20 hover:border-blue-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                        </div>
                      </div>
                      Volume threshold
                    </div>

                    <div className="bg-blue-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-blue-500/20 hover:border-blue-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                        </div>
                      </div>
                      Volume spike
                    </div>

                    <div className="bg-blue-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-blue-500/20 hover:border-blue-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-blue-300/40"></div>
                        </div>
                      </div>
                      Money flow index
                    </div>
                  </div>
                </div>

                {/* Trade Actions */}
                <div>
                  <h4 className="text-gray-300 text-xs font-medium uppercase tracking-wider mb-3 flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    Trade Actions
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-emerald-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-emerald-500/20 hover:border-emerald-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-emerald-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-emerald-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-emerald-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-emerald-300/40"></div>
                        </div>
                      </div>
                      Buy
                    </div>

                    <div className="bg-rose-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-rose-500/20 hover:border-rose-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-rose-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-rose-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-rose-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-rose-300/40"></div>
                        </div>
                      </div>
                      Sell
                    </div>

                    <div className="bg-orange-600 text-white text-sm py-2 px-4 rounded-md flex items-center w-max shadow-md cursor-move border border-orange-500/20 hover:border-orange-400/40 transition-colors">
                      <div className="flex flex-col mr-2 -ml-1">
                        <div className="flex space-x-0.5 mb-0.5">
                          <div className="w-1 h-1 rounded-full bg-orange-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-orange-300/40"></div>
                        </div>
                        <div className="flex space-x-0.5">
                          <div className="w-1 h-1 rounded-full bg-orange-300/40"></div>
                          <div className="w-1 h-1 rounded-full bg-orange-300/40"></div>
                        </div>
                      </div>
                      Set stop loss
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
