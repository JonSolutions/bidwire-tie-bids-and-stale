A few of us started using BidWire to auction off stuff we don't need anymore, and one auction went badly enough that I don't trust the bidding logic at all now.

I listed a lamp starting at $10.00. Someone bid $10.01 and took the lead. Then a second person also bid $10.01, the exact same amount, not a cent more, and BidWire accepted that bid too instead of turning it away. A bid should only be accepted if it's actually higher than the current leading bid. Matching it exactly shouldn't be enough to take the lead.

Separately, the first bidder decided to retract their $10.01 bid. I expected the lamp to go back to having no leader, since that was the only bid it had ever received, but instead the listing kept showing that retracted bid as the winning one, as if retracting it had done nothing at all. The screenshot below shows exactly this: the card still reads "leading: Alice" while Alice's own bid, right there in the history underneath, is marked retracted.

<img src="/app/problem_assets/retracted_leader.png" alt="the item card still crediting Alice as the leader while her own bid in the history below is marked retracted" width="900" />

A separate problem shows up whenever someone places a genuinely higher bid, one that actually gets accepted rather than rejected as a tie. On a different lamp I listed, someone bid well above the starting price, and their name and amount both showed up correctly in the bid history right away. The item card above it never budged though. Once any bid is placed, the card's price field freezes at whatever it was showing before that bid and never updates again, not even after a second or third bid comes in; only a full page reload fixes it. The leading bidder's name has the exact same problem, sitting on whoever led before the most recent bid until you reload. So the price and the leading name are never actually missing, they're just permanently stuck at whatever they were showing before the very first bid on that item, while the bid history list underneath stays accurate the whole time.

<img src="/app/problem_assets/broken.png" alt="the item card still reading no bids yet while the bid history below already shows Bob's accepted $15.00 bid" width="900" />

<img src="/app/problem_assets/target.png" alt="the item card correctly updated to leading: Bob and $15.00, matching the bid history" width="900" />

We also tried taking down a listing nobody wanted anymore. Clicking Remove doesn't silently fail either, it actually throws an error saying there's no item with that id, and the listing just stays there no matter how many times we click it or refresh the page.

And if you click "List item" twice quickly by accident, you end up with two identical listings for the same thing instead of one.

Here's what I'd expect: a bid has to genuinely exceed the current price to be accepted, not just match it. Retracting a bid should actually hand the lead back to whoever's next highest active bid is. The listing's price and leader should update the instant a bid goes through, no reload needed. Removing a listing should actually remove it. And clicking "List item" more than once quickly should never create the same listing twice.
