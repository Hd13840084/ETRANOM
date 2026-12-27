# v1526 Maximum call stack root
- Repro on v1525 disposable harness: boss mini/boss chest+gate and market buy/list/reload all worked, but class pick during creation threw `RangeError: Maximum call stack size exceeded` when danger module had arrived before the click.
- Root: `renderCreate` wrapper in danger-separate-v1161 called `renderCreate()` itself whenever createGate had class `show`; every class/race pick then recursed until stack overflow. Intermittent because it only happened after that module loaded.
- Fix: wrapper only renders once; module-arrival refill calls renderCreate exactly once if creation gate is already open.
- Also fixed invalid nested button CSS selector that made stylesheet parsing fail.
- No new SQL. Phone proof owed, no tick.
