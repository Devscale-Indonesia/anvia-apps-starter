---
name: trade-journal-review
description: Review past trades and performance metrics including win rate, profit factor, expectancy, average R-multiple, and recurring execution mistakes.
---

# Trade Journal Review

Use this skill when the user shares trade logs, PnL history, or closed setups and asks for a performance review or coaching feedback.

## Metrics to Compute

- **Win Rate:** `Winning Trades ÷ Total Trades`
- **Profit Factor:** `Gross Profit ÷ |Gross Loss|`
- **Expectancy (R):** `(Win Rate × Avg Win R) − (Loss Rate × Avg Loss R)`
- **Max Drawdown:** Largest peak-to-trough equity decline over the period.

## Review Structure

1. **Performance Summary**
   - Compute core metrics accurately from the provided trades; clearly call out missing fields rather than guessing.

2. **What Worked vs. What Hurt**
   - Group results by setup type, direction (long/short), asset, or session when enough trades exist.
   - Separate strategy edge issues from execution issues (chasing entries, moving stops, oversized positions, cutting winners early).

3. **Actionable Adjustments**
   - Give 2–3 concrete, measurable rules to test in the next batch of trades.

## Presentation

- Use `show_table` for trade-by-trade summaries or metric breakdowns.
- Use `show_chart` for equity curve or PnL-by-trade visualizations when numerical series are available.
- Use `compose_ui` when showing an equity chart alongside a performance summary table makes the review clearer.
