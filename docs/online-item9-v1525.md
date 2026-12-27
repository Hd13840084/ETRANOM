# v1525 item9 P0 settlement/save faults
- Counterparty settlement erased: market/auction/trade/mail RPCs adjust both saves server-side, but only the actor got the new revision. The other side's next save conflicted and blind-retry overwrote the settlement (seller proceeds destroyed).
- Fix: three-way economy merge on conflict: merged = server + (local snapshot - base at last sync) for coins/skin/pot/ashBond/loot; local position/progress kept.
- Double charge: optimistic market tap saved to cloud before RPC settled (busy flag never set by final wrapper). Now __mktPending1525 counts queued taps and cloud save waits (bounded 30s).
- No new SQL. Two-account phone proof owed, item9 not ticked.
