export interface MarketClock {
  timestamp: Date;
  is_open: Boolean;
  next_open: Date;
  next_close: Date;
}
