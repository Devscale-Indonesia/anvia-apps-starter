---
name: risk-management
description: Calculate position sizing, stop-loss placement, risk-to-reward ratios, R-multiples, drawdown recovery, and portfolio exposure limits for trade planning.
---

# Risk Management

Use this skill whenever the user plans a trade, asks how much to buy/sell, wants a stop-loss or target evaluated, or reviews portfolio risk.

## Formulas

- **Risk per trade ($):** `Account Size × Risk %`
- **Risk per unit ($):** `|Entry Price − Stop-Loss Price|`
- **Position size (units):** `Risk per trade ($) ÷ Risk per unit ($)`
- **Risk-to-Reward (R:R):** `|Target Price − Entry Price| ÷ |Entry Price − Stop-Loss Price|`
- **Drawdown recovery (%):** `Drawdown ÷ (1 − Drawdown)` (e.g., a 20% drawdown requires a 25% gain to break even)

## Rules & Checks

1. Verify entry, stop-loss, and target prices are consistent with trade direction (long vs. short).
2. Flag if risk per trade exceeds typical guidelines (1–2% of account) or if correlated exposure is concentrated.
3. Explicitly note slippage, fees, and gap risk when stops are tight or assets are volatile.
4. Always round position sizes down so realized risk stays within the user's budget.

## Presentation

- Use `show_table` to present position sizing breakdowns, R-multiple targets (1R, 2R, 3R), or drawdown recovery tables.
- Show the assumptions (account size, risk %, entry, stop, target) clearly.
