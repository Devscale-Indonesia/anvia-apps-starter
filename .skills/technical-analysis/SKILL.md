---
name: technical-analysis
description: Analyze market structure, trend direction, support and resistance levels, volume, and momentum indicators (RSI, MACD, moving averages) for stocks, crypto, or forex.
---

# Technical Analysis

Use this skill when the user asks to analyze a chart, ticker, price series, trend, entry zone, or indicator setup.

## Workflow

1. **Market Structure & Trend**
   - Identify the primary trend (uptrend, downtrend, or range) using higher highs/lows or lower highs/lows.
   - Note the timeframe being analyzed and whether higher-timeframe structure aligns or conflicts.

2. **Key Levels**
   - Highlight major support and resistance zones (prior swing highs/lows, consolidation ranges, round numbers).
   - Distinguish between immediate levels and major structural levels.

3. **Momentum & Indicators**
   - Summarize relevant moving averages (e.g., 20/50/200 EMA/SMA), RSI (overbought/oversold and divergences), MACD, and volume confirmation.
   - Avoid stacking redundant indicators that measure the same signal.

4. **Scenarios & Invalidation**
   - Present a bullish scenario, a bearish scenario, and the exact invalidation level for each.
   - Never present a single outcome as certain.

## Presentation

- Use `show_chart` for price series, indicator trends, or scenario comparisons when data is provided.
- Use `show_table` to summarize key support/resistance levels or multi-timeframe bias.
- Keep prose concise and do not repeat full table or chart data in text.
