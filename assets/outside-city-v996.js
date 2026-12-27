/* v1105 label/banner overlap root: stack search ran before
   the viewport clamp and the clamp had no vertical limit, so
   district/quarter banners above the screen were dragged to
   top+54 over minimap/place pill, colliding after the search;
   NPC plates bypassed the stack entirely. Safe band below top
   HUD / above joystick is now inside the search, collision is
   checked at final clamped x, no free safe row hides the
   label that frame, NPC/cat/remote plates share the stack.
   Preserve instant purchases/actions, carpenter 20, instant
   permanent save, 50 bridges, approved NEW 20x5, 10
   plots/district, no extra button, resources untouched,
   rich-city v291 not applied. */
/* v1064 cross-tab single sender: live v1055 entry still
   incomplete on the busy server, form FPS63 avg59, so the
   form was smooth and the gateway was the fault. Every open
   tab also resumed the same durable pending confirm and
   rewrote the same one-array journal, so two tabs could
   send one instant tap twice or erase each other's record.
   Records now live under per-record keys (legacy array
   migrated), the originating/resuming tab owns a lease
   (Web Lock when available, verified lease otherwise,
   heartbeat while confirming, same-tab reload keeps its
   identity), and only that tab sends. Preserve instant
   purchases/actions no server-slow/in-progress, carpenter
   20 select, instant permanent no-lag save, 50 bridges
   entrances open centre crossable rails solid water closed
   plaza clear hall, approved NEW 20x5 no city building few
   ready/player builds rest, 10 plots/district, no extra
   button, resources untouched, rich-city v291 not applied.
*/
/* v1063 market rollback belongs to the market tap alone:
   the v1050 toast wrapper rolled back the oldest pending
   market snapshot for ANY toast containing the Persian
   failure phrase, so a deterministic refusal from home,
   guild, mail, house or echo while a market confirm was
   still behind the hero refunded the optimistic buy/list/
   bid even though the market tap itself later succeeded or
   had already committed ambiguously (coins/item could then
   duplicate). The market confirm now returns its own exact
   outcome (success / deterministic refusal / ambiguous /
   account paused), only that refusal restores that exact
   snapshot delta, unrelated failure toasts never touch the
   market, and journal resume joins the same silent market/
   echo queues instead of bypassing a live tap. Preserve
   instant purchases/actions no server-slow/in-progress,
   carpenter 20 select, instant permanent no-lag save, 50
   bridges entrances open centre crossable rails solid water
   closed plaza clear hall, approved NEW 20x5 no city building
   few ready/player builds rest, 10 plots/district, no extra
   button, resources untouched, rich-city v291 not applied.
   v1062 pending instant confirm survives reload/close:
   v1061 kept an ambiguous tap safe only inside the same page
   life; closing/reloading while home/guild/mail/world-boss/
   house/market/echo confirmation was queued, sending or
   ambiguous lost the confirm entirely (optimistic state was
   saved, server state unknown). Every instant tap now writes
   a small account-bound journal record synchronously on the
   tap (no frame work): queued/unsent resumes and sends once
   after reload/online/focus, sending/ambiguous never resends
   blind -- read-only state reconciles home/guild/world-boss/
   house (applied=done, missing=one safe send, unknown=calm
   poll), mail/market/echo keep the optimistic tap with no
   second send, idempotent claim resends safely. Success or
   deterministic refusal removes the record; account change
   pauses it for that account; fresh start clears it. Preserve
   instant purchases/actions no server-slow/in-progress,
   carpenter 20 select, instant permanent no-lag save, 50
   bridges entrances open centre crossable rails solid water
   closed plaza clear hall, approved NEW 20x5 no city building
   few ready/player builds rest, 10 plots/district, no extra
   button, resources untouched, rich-city v291 not applied.
   v1061 ambiguous busy-server reply never double-spends:
   v1060 retried every transient confirm, but a 504/abort/
   lost body after the server committed is ambiguous for
   non-idempotent taps (mail send, home/guild spend, market
   list/bid, echo create, house deliver): resending could
   apply the same tap twice and deduct twice. Errors now
   split not-sent (no token/auth/rate-limit: safe retry)
   from ambiguous (gateway/timeout/fetch/body: may have
   committed). Idempotent confirms still retry; ambiguous
   non-idempotent taps are never resent or rolled back --
   read-only state reconciles home/guild/world-boss/house
   (applied -> success, missing -> one safe resend, unknown
   -> calm poll), mail/market/echo keep the optimistic tap
   with no second send. No slow/in-progress toast, coins
   once. Preserve instant purchases/actions, carpenter 20
   select, instant permanent no-lag save, 50 bridges,
   approved NEW 20x5, 10 plots/district, no extra button,
   resources untouched, rich-city v291 not applied.
   v1060 instant confirm never abandons on a busy server:
   confirm1045 gave up after 1 try (3 for idempotent) and
   rolled the tap back on a transient 504, house RPC gave up
   after 2 and houseConfirm/deliver kept the optimistic state
   with no retry ever, market/echo answered once; a busy
   gateway therefore undid instant purchases/actions or left
   carpenter choice/stage unconfirmed forever, and a retap
   could double-spend. Transient now retries calmly behind
   the hero until success, deterministic refusal (exact delta
   rollback) or account change, for instant actions, house,
   market and echo. A late success reply also carried stale
   server state over progress made while confirming (mail/
   home/guild/market apply); server state now merges by the
   tap delta so pending earnings/items survive. Preserve
   instant purchases/actions no server-slow/in-progress,
   carpenter 20 select, instant permanent no-lag save, 50
   bridges, approved NEW 20x5, 10 plots/district, no extra
   button, resources untouched, rich-city v291 not applied.
   v1059 progress during a pending instant confirm survives:
   a late server reply carried the cloud balance from before
   earnings made while the plot confirm was pending and
   overwrote them, and instant-action/market rollback restored
   a whole pre-tap snapshot, erasing coins, items and progress
   gained while the confirm ran behind the hero. Now claim
   success keeps the exact local deduction (retry success
   deducts the refunded cost from the current balance), and
   rollback reverses only the optimistic delta, three-way
   merging object state so later progress stays. Save stays
   instant/permanent/no-lag; no slow/in-progress toast.
   v1058 carpenter choice survives claim flush-retry: live v1047
   retry still could not enter on the busy server, form FPS144
   avg120 (form smooth, gateway fault). Root below: when the
   instant plot confirm met insufficient cloud coins, it rolled
   the plot back (pending cleared, houseBuild nulled), flushed
   earnings and retried; success reapplied an empty plot, so a
   house plan chosen at the carpenter during the pending confirm
   was silently erased, and the queued choose RPC could exit on
   the cleared pending flag, see no plot, and restore its stale
   pre-choose snapshot -- resurrecting a rolled-back plot. The
   flush itself also gave up waiting after 3s, so a longer
   keepalive save made the "real" flush a dropped no-op. Now the
   chosen build is captured and restored on retry success,
   pending stays set through rollback/flush/retry so choose keeps
   waiting, a transient retry reapplies the optimistic claim and
   continues the calm confirm loop instead of a final refusal,
   house confirm never restores a snapshot over a rolled-back
   plot, and realFlush waits out the running save then carries
   the latest state. Preserve instant purchases/actions no
   server-slow/in-progress, carpenter 20 select, instant permanent
   no-lag save, 50 bridges entrances open centre crossable rails
   solid water closed plaza clear hall, approved NEW 20x5 no city
   building few ready/player builds rest, 10 plots/district, no
   extra button, resources untouched, rich-city v291 not applied.
   v1057 permanent-save keepalive truth: pagehide/hidden called
   saveCloudNow({keepalive:true}), but every wrapper between the
   page and the base save (v294/v295 action locks, v298 queue,
   v299 fresh-start drain, v300 sign-out drain) dropped opts, so
   the closing save was an ordinary fetch; worse, the action locks
   waited behind a running RPC and the queue parked it behind a
   non-keepalive save, so closing the page could lose the latest
   cloud snapshot. Keepalive now forwards through every wrapper,
   starts immediately instead of waiting/queueing, and the base
   save runs it in parallel with counted flights (only the latest
   reply moves legacy/revision). Direct flush/warm/pagehide saves
   also obey the account-pending block (same account only), so a
   busy-server instant entry cannot conflict-retry stale local
   state over the cloud; a plot confirm that meets insufficient
   cloud coins while the account read is still landing retries
   behind the hero instead of rolling back the instant purchase
   and carpenter choice. Preserve instant purchases/actions no
   server-slow/in-progress, carpenter 20 select, instant permanent
   no-lag save, 50 bridges entrances open centre crossable rails
   solid water closed plaza clear hall, approved NEW 20x5 no city
   building few ready/player builds rest, 10 plots/district, no
   extra button, resources untouched, rich-city v291 not applied.
   v1056 entry/pending liveness: live v1048 retry still could not enter on the busy server while form FPS was 144 avg120, so the form was smooth and the gateway was the fault. Refresh/account/auth retries in index no longer expire during a long busy entry, fresh start clears backup/simple local saves plus pending claim, and the pending instant plot confirm below resumes for the whole page life (online/pageshow/focus/visible + calm 5s watcher) instead of stopping after about 63s or deleting itself when the plot had not restored yet; carpenter choice therefore cannot wait forever behind a stranded claim. Preserve instant purchases/actions no server-slow/in-progress, carpenter 20 select, instant permanent no-lag save, 50 bridges entrances open centre crossable rails solid water closed plaza clear hall, approved NEW 20x5 no city building few ready/player builds rest, 10 plots/district, no extra button, resources untouched, rich-city v291 not applied. v1055 claim-confirm liveness: confirmRun1044 gave up after six transient delays while __instantPending1044 stayed set, and carpenter choose then awaited the already-resolved claim flight in a tight microtask loop, freezing FPS and never retrying the purchase/house choice. Confirm now retries calmly forever behind the tap until success/deterministic rollback/account change, duplicate resume/online confirms share one flight, and choose waits on a real timer. Preserve instant purchases/actions, carpenter 20 select, instant permanent no-lag save, 50 bridges, approved NEW 20x5, 10 plots/district, no extra button, resources untouched, rich-city v291 not applied. v1054 unreadable-body truth: v1053 deadlines abort a stalled body, but direct sign-in/refresh/account/cloud-save and claim/house/instant RPCs swallowed the json error as empty, HTTP 200 non-transient or outright success, so entry stopped retrying and saves/confirms could count unconfirmed; every unreadable body is now a transient timeout that retries/rolls back, valid JSON null and 204 still succeed. Preserve instant purchases/actions, carpenter 20 select, instant permanent no-lag save, 50 bridges, approved NEW 20x5, 10 plots/district, no extra button, resources untouched, rich-city v291 not applied. v1053 entry/save/action body deadline: index fetch1030 cleared its own and the caller abort deadline at headers, so a stalled response body held sign-in/cloud-save/SDK actions forever with no retry; deadlines now live until body consumed or cap aborts it. Preserve instant purchases/actions, carpenter 20 select, instant permanent no-lag save, 50 bridges, approved NEW 20x5, 10 plots/district, no extra button, resources untouched, rich-city v291 not applied. v1052 live v1049 entry incomplete busy-server form (FPS form45 avg46): index password grant single sequential attempt with growing 5/9/12s deadline (was 3 parallel hedges aborted at 2.5s loading the gateway), 429/500/rate-limit transient, calm auth retry backoff. Preserve 50 bridges, approved NEW 20x5, 10 plots/district, no extra button, resources untouched, rich-city v291 not applied. v1051 live v1047 entry incomplete busy-server form no answer + form FPS fluctuated: index auth-form frames only update badge (no quality realloc/sim behind form), v1050 entry auto-retry kept. Preserve 50 bridges, approved NEW 20x5, 10 plots/district, no extra button, resources untouched, rich-city v291 not applied. v1050 entry/carpenter/save/purchases/FPS: live v1048 entry sat on busy-server form no answer (FPS form65 avg47, hero/coins safe) -> index transient account/sign-in auto-retry + 3s entry deadline + definitive-empty-only creation; stale outside map wiping bought plot/houseBuild fixed below (ownership preserved, queued carpenter choice applied when plot lands, Dara active-build opens stage panel); save backup local + keepalive queued during cloud flight (index); market buy/cancel/list/bid/trade coins+item same frame with exact rollback, market/echo/admin silent queues, in-progress/server-slow toasts never reach Eron; quarter object cached per district/quarter (FPS). Preserve 50 bridges entrances open centre crossable rails solid water closed plaza clear hall, approved NEW 20x5 no city building few ready/player builds rest, 10 plots/district, no extra button, resources untouched, rich-city v291 not applied. v1048 carpenter select behind instant claim: choose confirm waits the real claim flight (no 45s cap firing into no-plot rollback), compact 20-row carpenter panel, idle permanent save + cloud dirty generation (index). Preserve v1047 reload place/FPS, v1046 carpenter/save, v1044/v1045 instant purchases no server-slow/in-progress, 50 bridges, approved NEW 20x5 no city building few ready/player builds rest, 10 plots/district, no extra button, resources untouched, rich-city v291 not applied. v1047 faster/better: live v1046 entry online, reload lost the outside workshop place to the city fountain (index drawMini outside root + newer-local position kept), city FPS1-3 avg2-3 gate10 bridge14-21 avg6-8 carpenter18-22 avg6-7, Dara panel cabin300 stone900 villa2500 view-only coins506. FPS roots: band-cache thrash single animated blit low (fps-ground), city piece 35% pre-scale + label sprite once (map-root), outside house piece 35% variant low, plate/body medium smoothing low; animation/detail return sustained. Preserve v1046 carpenter 20 select + instant permanent no-lag save, v1044/v1045 instant purchases/actions no server-slow/in-progress, 50 bridges, approved NEW 20x5 no city building few ready/player builds rest, 10 plots/district, no extra button, resources untouched, rich-city v291 not applied. v1043 faster/better: entry account read retries after direct token refresh (index), claim RPC never falls back to an unbounded SDK call, panel-open world redraw throttled at low FPS (index), bridge arch ribs follow camber in cached piece. 50 bridges entrances open centre crossable rails solid water closed plaza clear hall. Approved NEW 20x5 no city building few ready/player builds rest every plot natural district decor 10 plots/district connected distinct stage design at stage start Clash 5-stage resources untouched rich-city v291 not applied. v1042 faster/better: login form usable before SDK (index), hedged sign-in/claim losers really aborted, claim hedges never re-wait token refresh, outside static list merged without per-frame copy, bridge sign shadow seated (was a 700px streak). 50 bridges entrances open centre crossable rails solid water closed plaza clear hall. Approved NEW 20x5 no city building few ready/player builds rest every plot natural district decor 10 plots/district connected distinct stage design at stage start Clash 5-stage resources untouched rich-city v291 not applied. v1041 faster/better: saved-session entry before SDK + cloud-save scope root + direct hero create (index), claim token preflight so refresh never eats the hedged attempt, occupancy signature sees own claim at once, label boxes pooled (FPS). 50 bridges entrances open centre crossable rails solid water closed plaza clear hall. Approved NEW 20x5 no city building few ready/player builds rest every plot natural district decor 10 plots/district connected distinct stage design at stage start Clash 5-stage resources untouched rich-city v291 not applied. v1040 faster/better: presence+cloud-save self-recover (index), outside entity loop no save/restore per entity (only clip-risk plaza pieces isolated), claim writes occupancy locally at once so map/minimap/panel agree before background refresh. 50 bridges entrances open centre crossable rails solid water closed plaza clear hall. Approved NEW 20x5 no city building few ready/player builds rest every plot natural district decor 10 plots/district connected distinct stage design at stage start Clash 5-stage resources untouched rich-city v291 not applied. v1039 faster/better: live v1034 entry instant, FPS city1-5 outside5-12 spike35 end6, click fountain/gate path stuck behind workshop/fence, joystick up south of fountain uncertain, bamboo pole in plot/path, black pit spots, cut stone strip, fence/label/minimap mismatch, central bridge both ways, west bridge invisible fence, plot29 interact opened no panel. Roots: presence died before SDK + outside scene filtered out, cloud save waited SDK, pure cardinal slide chose a side, route samples jumped fence + no civic nodes, solid props on paths, chunk-end stone strokes, gate collision ate visible opening, minimap key ignored occupancy, plot point/priority wrong. All fixed below; 50 bridges entrances open centre crossable rails solid water closed plaza clear hall. Approved NEW 20x5 no city building few ready/player builds rest every plot natural district decor 10 plots/district connected distinct stage design at stage start Clash 5-stage resources untouched rich-city v291 not applied. v1038 faster/better: entry refresh+account+signup direct REST no SDK (existing hero never sent to creation), claim refreshes expired token direct before RPC, entity/dynamic buffers reused (FPS). v1037: Eron faster+better, cannot enter, plot buy slow/error/in-progress. Entry sign-in direct GoTrue REST hedged (no SDK CDN wait, session persisted+adopted), claim direct PostgREST RPC with cached token (no SDK wait, hedged idempotent, coins once, double-tap silent), NPC near-scan cached 120ms bucket instead of rebuilt every frame (FPS). 50 bridges entrances open centre crossable rails solid water closed plaza clear hall. Approved NEW 20x5 no city building few ready/player builds rest every plot natural district decor 10 plots/district connected distinct stage design at stage start Clash 5-stage resources untouched rich-city v291 not applied.
/* v1143 ground layers isolated (live v1142 flat green, no canal/cobble): broken texture never throws/skips/covers detail+cobble+canal, fault/missing chunk paint exact old ground direct, never flat green. v1142 draw path restored EXACTLY v1128 (live v1139-v1141 flat-green/strip/hero-gone): every v1129-v1141 draw-path change removed -- stamp/overlay/view-cache/fault guards/hero fallback/clamp changes; only v1137/v1138 identity entities + version kept. */
/* v1139 restore previous outside ground (Eron 18:06: river and cobbles gone): v1129-v1136 meadow stamp/overlay deleted; exact v1128 composition back -- district texture .88, ground detail, warm cobble stone996, plaza/promenade/garden/paths, blue-first canal. Identity entities v1137/v1138 kept grounded on restored map. */
/* v1138 outside region 2 identity: waterfall cliff/mist/rainbow, viewing deck, garden gazebo, flower terraces, secret stepping path, butterflies; separate entities, foundation/contact/depth/exact collision, existing interact only. */
/* v1137 outside region 1 identity: forest-lake dock/boat/reeds/fishing, shrine, herb beds, secret stepping path, fireflies; separate entities, foundation/contact/depth/exact collision, existing interact only. */
/* v1036 faster/better: Eron said make it faster and better, cannot enter, plot buy slow/error/in-progress. Entry double-tap shares one silent flight (no 'in progress'), auth gateway abort 3.5s->2.5s, sign-in hedges 0/450/1100ms; claim hedges 0/200/550ms with shorter caps and recovery; outside frame reuses merge/dynamic buffers (double-buffered) and squared-distance prop cull, no fresh arrays per frame. 50 bridges entrances open centre crossable rails solid water closed plaza clear hall. Approved NEW 20x5 no city building few ready/player builds rest every plot natural district decor 10 plots/district connected distinct stage design at stage start Clash 5-stage resources untouched rich-city v291 not applied.
/* v1035 faster/better: live v1032 auto-entry no reload/504, FPS start14 avg9 move20 avg13 north-trench3 end4, plot49 panel 200 coins506 view-only. Cached tap enters before SDK wait, sign-in hedged 0/800/1800ms first success wins, claim hedges 0/300/750ms + shorter recovery, low-FPS entity filter in-place + nearer prop/NPC cull at the heavy north gate/bridges. 50 bridges entrances open centre crossable rails solid water closed plaza clear hall. Approved NEW 20x5 no city building few ready/player builds rest every plot natural district decor 10 plots/district connected distinct stage design at stage start Clash 5-stage resources untouched rich-city v291 not applied.
/* v1034 faster/better: SDK modulepreload during parse, claim hedges 0/400/1000ms, token warm on panel, texSig/chunkSuffix memoised, label blit without save/restore, fewer low-FPS sim/minimap/near costs. 50 bridges entrances open centre crossable rails solid water closed plaza clear hall. Approved NEW 20x5 no city building few ready/player builds rest every plot natural district decor 10 plots/district connected distinct stage design at stage start Clash 5-stage resources untouched rich-city v291 not applied.
/* v1033 faster/better: instant local-hero entry (no account/deferred wait), hedged idempotent claim, idle-only ground prefetch; live v1031 FPS6-18 avg8-16, plot bridge crossed, entrance lantern/post base stuck, rail not crossed, yellow oval separate/floating at north entrance, ring under feet, no dark hero shadow, black/brown oval pits on grass, plot49 buy200 view-only coins506. Roots: active map-root ring was faint ellipse, entry return post+inward lantern sat in bridge mouth, district tint/garden/pad textures too dark. Now polygon shadow/ring, mouth post deleted + lantern on rail post, ground tints lightened. 50 bridges entrances open centre crossable rails solid water closed plaza clear hall. Approved NEW 20x5 no city building few ready/player builds rest every plot natural district decor 10 plots/district connected distinct stage design at stage start Clash 5-stage resources untouched rich-city v291 not applied.
   v1032 faster entry/purchase/FPS; v1031 live v1028: entry timeout then online, outside stayed, FPS city2-3 outside3-6, main bridge flat/camber unclear, rails low, quarter label over hero name, no shadow under hero, black ovals grass/garden, quarter panel opened/closed with no buy button seen. Roots: rails were straight chords at 58/34px and deck rows flat rectangles, hero name plate bypassed label999 boxes, quarter panel never offered its nearest empty plot, hero contact shadow too faint/small, ground tint patches still dark ovals. Now taller curved rails/posts following camber, sloped deck rows, hero name reserved in label stack, quarter/district panels offer nearest empty plot claim instantly (existing claimPlot, no extra screen button), stronger directional hero shadow, ground patches lightened/irregular, FPS light start kept. 50 bridges entrances open centre crossable rails solid water closed plaza clear hall. Approved NEW 20x5 no city building few ready/player builds rest every plot natural district decor 10 plots/district connected distinct stage design at stage start Clash 5-stage resources untouched rich-city v291 not applied.
   v1028 live v1025/v1026/v1027: FPS2-13, destination ring
   stretched/clipped under entities, name displaced off the
   cambered deck, transparent irregular shadow spots, labels
   clipped at the edge and overlapping, click on deck made
   no move, camera return stuck on the plot-66 fence post,
   plaza unreachable, mid-bridge hero crossed the left rail
   to the water edge, camber still not clear, hero hidden
   behind wall/foundation with name/ring detached, stuck
   south crossed the garden fence, building shadow absent,
   joystick weak, login HTTP504 twice/thrice stranding the
   form. Roots: legacy reset fence/water/body sweeps still
   ruled over this map, destination ring drew under every
   entity, queued name labels ignored deck lift, label999
   had no viewport clamp and overlapped on the last row,
   unstick sampled too coarsely and could step through a
   rail/fence, behind-fade started too late, fence/rail/
   ground-join blits carried large transparent margins.
   Now legacy outside sweeps off, current-truth click route
   through gates/bridges/bypasses to plaza, ring complete
   over ground, names ride camber, labels clamped/hidden
   instead of overlapping, unstick segment-checked every
   8px and never sideways off deck, stronger camber, hero
   readable behind wall, seated visible building shadow,
   tight fence/rail/deck/ground pieces for FPS, auth 504
   retries itself. 50 bridges, entrances open, centre
   crossable, rails solid, water closed, plaza bridge
   clear of hall. Approved NEW 20x5, no city building,
   few ready/player builds rest, every plot natural/
   superb, district decor, 10 plots/district, connected
   distinct, gaps open, stage design at stage start,
   Clash 5-stage, quality/FPS, no extra button,
   resources untouched, rich-city v291 not applied.
   v1027 live v1020/v1022/v1024/v1023: crossing worked but
   camber imperceptible, bridges read identical/flat, canal a
   straight artificial band, lamp over water, identical bridge
   labels on grass, empty signs, north avenue dead-ended at
   the q3 hall, garden/plaza unjoined, black oval grass spots,
   hard garden polygon, fence-post hole, minimap one tiny
   bridge tag, hero unstick could jump between bridges into
   water, hall button far. Now perceptible camber + truly
   distinct role geometry, meandering canal calmed at decks
   with reed heads/leaves and flow streaks, lanterns on the
   posts inside the rails, role labels on the south deck,
   carved sign text, stone bypass lanes around q3/q4 halls,
   garden-to-plaza lanes, soft beds/ground, solid wood fence
   posts, every bridge glyph on the minimap, unstick never
   teleports through a solid, hall ring/button aligned.
   50 bridges, entrances open, centre crossable both ways,
   rails solid where drawn, water beside closed, plaza
   bridge clear of hall. Approved NEW 20x5, no city building,
   few ready/player builds rest, every plot natural/superb,
   district decor, 10 plots/district, connected distinct,
   gaps open, stage design at stage start, Clash 5-stage,
   quality/FPS, no extra button, resources untouched,
   rich-city v291 not applied.
v1026 Eron bridges still warped/unnatural, too few,
   cannot cross, plaza bridge stuck to building; outside
   much much better, still work. Root read: v1024 cambered
   the deck, rails and posts, but the hero still walked the
   flat axis, so at mid-span his feet, ring, name and dust
   sank through the raised boards and the crossing still
   read unnatural. v1025 added bridgeLift1025 but put the
   hero lift in the reset renderer, which this file's active
   outside renderer supersedes, so the live hero and every
   other living body still walked the flat axis and sank
   through the raised boards. Now the active renderer rides
   hero, NPCs, builder, remote players and cats on the exact
   camber (companion after its own move), settling to zero
   at both thresholds; depth stays on the ground axis. Collision and the walking
   axis stay straight, entrances open, centre crossable,
   rails solid where drawn, water beside closed, plaza
   bridge clear of hall, 50 bridges. Approved NEW 20x5,
   no city building, few ready/player builds rest, every
   plot natural/superb, district decor, 10 plots/district,
   connected distinct, gaps open, stage design at stage
   start, Clash 5-stage, quality/FPS, no extra button,
   resources untouched, rich-city v291 not applied.
v1024 Eron bridges still warped/unnatural, too few,
   cannot cross, plaza bridge stuck to building; outside
   much much better, still work. Root read: deck, side beams
   and both rails were drawn perfectly flat and rectangular,
   so every crossing read as a board laid on the ground, not
   a footbridge carrying weight over water. Now each bridge
   has a gentle true camber: deck boards, side beams, side
   face, every rail span, posts, lanterns and banners rise
   together to mid-span and settle to zero at both thresholds,
   avenue highest, garden lower, plot lowest. Straight axis,
   entrances open, centre crossable, rails solid where drawn,
   water beside closed, plaza bridge clear of hall, 50
   bridges. Approved NEW 20x5, no city building, few ready/
   player builds rest, every plot natural/superb, district
   decor, 10 plots/district, connected distinct, gaps open,
   stage design at stage start, Clash 5-stage, quality/FPS,
   no extra button, resources untouched, rich-city v291
   not applied.
v1023 Eron bridges still warped/unnatural, too few,
   cannot cross, plaza bridge stuck to building; outside
   much much better, still work. Root read: role bodies still
   landed as a sharp stone rectangle on the bank with the same
   wood/stone in every district, so 50 crossings read as one
   pasted piece repeated. Now every landing is seated city
   method: symmetric stone wing walls into both banks, a
   threshold step + worn landing fan joining the approach,
   riprap + ripple + reflection where abutment meets water,
   and district wood/stone palettes (10 distinct). All baked
   in the cached bridge piece, zero frame cost. 50 bridges,
   entrances open, centre crossable, rails solid where drawn,
   water beside closed, plaza bridge clear of hall. Approved
   NEW 20x5, no city building, few ready/player builds rest,
   every plot natural/superb, district decor, 10 plots per
   district, connected distinct, gaps open, stage design at
   stage start, Clash 5-stage, quality/FPS, no extra button,
   resources untouched, rich-city v291 not applied.
v1022 Eron bridges still warped/unnatural, too few,
   cannot cross, plaza bridge stuck to building; outside
   much much better, still work. Root read: all five bridges
   in a district were near-identical longitudinal-plank slabs
   and the v1021 diagonal guide wings bent the silhouette, so
   50 bridges read as three repeated warped copies. Now each
   role has its own body: grand avenue bridge by the plaza
   (widest, stone-capped posts, paired banners), garden
   bridges (flower boxes + vines on the rails), narrow plot
   footbridges; deck boards run across the walking axis with
   staggered joints and a worn centre, entry returns are
   straight and parallel (diagonal wings deleted), entrances
   open, centre crossable, rails solid where drawn, water
   beside closed, plaza bridge clear of hall. Approved NEW
   20x5, no city building, few ready/player builds rest,
   every plot natural/superb, district decor, 10 plots/
   district, connected distinct, gaps open, stage design at
   stage start, Clash 5-stage, resources untouched,
   rich-city v291 not applied.
   v1021 live v1019 roots: rail posts/collision ran to the
   deck ends, so the south-west entry corner trapped the hero
   on the west rail; water between bridges still read grass;
   the foundation apron was a big trapezoid with weak shadow;
   regular oval ground spots; empty plots read plain grass;
   hero redrawn over a faded hall read standing on its roof
   edge; ~half the frame entities were soft flower/grass/
   pebbles blitted every frame. Now posts/rails stop short of
   both abutments with flared guide wings and collision only
   where rails are drawn, canal is wider blue-first with the
   green texture barely over it, apron is tighter with a
   stronger directional contact shadow, ground patches are
   irregular and ungridded, empty plots carry a packed-earth
   building pad with stone edging, hero behind a building is
   revealed by the fade + ring + name only (never a body on
   the roof), and soft ground-cover props are baked into the
   cached ground chunk instead of per-frame entities.
   Approved NEW 20x5, no city building, few ready/player
   builds rest, every plot natural/superb, district decor,
   10 plots/district, connected distinct, gaps open, stage
   design at stage start, Clash 5-stage, no extra button,
   resources untouched, rich-city v291 not applied.
   v1020 live v1014/v1016 roots: opaque green water texture
   covered the blue canal, plaza had no base colour, plot
   bridges landed inside fenced yards, labels could still
   overlap, and ground chunks built full-size in the draw
   frame. Water is blue-first and wider, plot bridges join
   public canal promenades outside recessed canal fences to
   the garden bridges/streets, labels search up/down, plaza/
   ground read before textures, fence/bridge pieces are
   tight, and missing ground builds half-size then exact in
   idle time. Bridge route truth + tight rail pieces + cell-safe
   static entities: plot bridges used to land in the q4 yard
   with no joined stone route to the street, every rail span
   blitted a full-height mostly transparent canvas, and the
   256px static-entity cache could omit a bridge/building
   entering the frame inside one camera cell. Now the south
   landing joins a garden-side lane around the house to the
   front gate and street (minimap draws the same route),
   rail/deck pieces are tight-cropped, and the static list is
   built for the whole camera cell then bounds-culled per
   frame. All 50 bridges stay straight, natural, crossable,
   rails solid where drawn, water beside closed, plaza bridge
   clear of hall. Approved NEW 20x5, no city building, few
   ready/player builds rest, every plot natural/superb,
   district decor, 10 plots/district, connected distinct,
   gaps open, stage design at stage start, Clash 5-stage,
   no extra button, resources untouched, rich-city v291 not
   applied.
   v1019 bridge depth truth, city method: the deck and
   abutments stay ground under the crossing hero, while every
   rail span is its own cached depth entity seated at its
   south post base. The old whole-bridge ground layer painted
   the hero over the north/middle rails and posts, so crossing
   read warped/unnatural even with a straight deck. All 50
   bridges stay straight, natural, crossable, rails solid
   where drawn, water beside closed, plaza bridge clear of
   hall. Approved NEW 20x5, no city building, few ready/
   player builds rest, every plot natural/superb, district
   decor, 10 plots/district, connected distinct, gaps open,
   stage design at stage start, Clash 5-stage, no extra
   button, resources untouched, rich-city v291 not applied.
   v1018 live v1013: FPS1-4, bridge straight but grass under
   it (no water), minimap blue span did not reach, west side
   stuck, crossing unproven, oval ring/deck/foundation/plaza,
   oval floating shadow, hero stuck on roof, overlapping
   labels, empty sign, sparse garden. Root water: canal band
   only filled from its texture, so a chunk built before the
   water/stone texture decoded showed grass under the deck;
   now every band/path fills its real colour first and the
   texture joins over it. Minimap canal is clipped to its
   district and every bridge path is drawn to its real reach
   (garden 765 to both streets). Hero inside a solid (roof/
   facade/west fence) is eased to nearest open floor, and the
   entrance notch stops at the threshold, never the facade.
   Ring and building shadow are irregular stone/directional
   polygons, labels stack instead of overlapping, signs carry
   carved text lines + label, gardens gain inner soft rows
   clear of bridge paths, static entities stay pre-sorted
   (FPS). All 50 bridges, approved NEW 20x5, no city building,
   few ready/player builds rest, 10 plots/district, gaps open,
   stage design at stage start, Clash 5-stage, no extra
   button, resources untouched, rich-city v291 not applied.
   v1017 Eron: wooden bridges still warped/unnatural, too
   few, not crossable, plaza bridge stuck to building;
   outside much much better, still work. Root: the deck was
   304/244 long over a ~110-wide canal, so most of every
   bridge lay as a flat wooden slab on dry land and its stone
   approach was wider than the avenue itself. Now the deck
   spans only water + stone banks (216 avenue / 192 others,
   narrower city scale), with a visible side face, support
   piles and braces in the water, tapered approaches narrower
   than the deck, and baked reeds/pebbles/light on the banks
   clear of every crossing. All 50 bridges stay, centre
   crossable, rails solid where drawn, water beside closed,
   plaza bridge clear of the hall. Approved NEW 20x5, no city
   building, few ready/player builds rest, every plot
   natural/superb, district decor, 10 plots/district,
   connected distinct, gaps open, stage design at stage
   start, Clash 5-stage, quality/FPS, no extra button,
   resources untouched, rich-city v291 not applied.
   v1016 Eron: wooden bridges too few and unnatural; live
   v1010 FPS1-4, empty signs, bridge/plaza/spawn route
   unreadable, fragmented fence, weak shadow, hero ghost/
   invisible on roof, gate building ghost, bridge unproven.
   Signs always carry their label while in view and boards
   are carved, labels dedupe by text+place (same text at two
   bridges/plots no longer eats the second), every bridge is
   labelled near, front-fence canvas no longer clips its
   contact shadow, hero-behind building fade is .52 with the
   hero redrawn readable over it (never invisible on a roof,
   building never a .36 ghost). Root bridges:
   only 6 of 10 districts had a canal at all, so 4 districts
   had no bridge and the canal stopped dead at district seams
   (2|3, 9|10) like a cut picture; the wavy bank phase also
   jumped at every seam. Now every district carries its canal
   with five bridges (50 total: both plot gates, both garden
   paths, avenue), q3 halls/keepers/neighbours/props/fence
   gates follow the same canal rules everywhere, plaza bridge
   clear of its hall in all 10, and the bank wave is a
   continuous function of world x so water, banks and
   collision join across seams. Centre crossable, rails solid
   where drawn, water beside closed, entrances open.
   v1015 Eron: wooden bridges still warped/unnatural, too few,
   not crossable, plaza bridge stuck to building; outside much
   much better, still work. The v1011 picture itself carried a
   crossbar across the north entrance, baked oval shadow and
   detached stone slabs, so it read as a ladder pasted over the
   canal. Deleted that picture: every bridge is now a cached
   city-method piece composed once (stone abutments seated in
   both banks, plank deck with worn centre, side beams, posts,
   two raised rails, corner lanterns, district accent), deck
   ground under the crossing hero and south corner posts in a
   front depth layer, entrances completely open, 30 bridges,
   centre crossable, rails solid where drawn, water beside
   closed, plaza bridge clear of hall. Approved NEW 20x5, no
   city building, few ready/player builds rest, every plot
   natural/superb, district decor, 10 plots/district, connected
   distinct, gaps open, stage design at stage start, Clash
   five-stage, quality/FPS, no extra button, resources safe.
   v1014 Eron: wooden bridges warped/unnatural, too few,
   not crossable, plaza bridge stuck to building; outside
   much much better, still work. Root: bridge sprite carried
   transparent margins, so drawn rails sat ~83px from centre
   while collision/deck exemption stood at 112px -- hero
   walked through the visible rail into an invisible deck
   strip beside it. Now the tight real bridge body is drawn
   at exact aspect (avenue 250x304, others 200x244), rails/
   deck/water/approach all share the drawn body (rail 98/78),
   30 bridges kept, q3 hall clear of deck. Yard and front-
   join props were the last per-frame env-atlas downscales;
   they now blit the cached prop sprite like garden props.
   Approved NEW 20x5, no city building, few ready, player
   builds rest, every plot natural/superb, district decor,
   10 plots/district, connected distinct, gaps open, stage
   design at stage start, Clash five-stage, quality/FPS.
   v1013 live v1008: FPS0-3, oval plaza ring, lantern light
   ring, stretched label, bridge unreachable, joystick,
   detached platform/weak shadow, hidden hero, fence gaps,
   flat garden. Plaza inner oval ring deleted for irregular
   stone joints; lantern halo small/soft with real body;
   label font shrinks to natural width; foundation apron
   raised into body + stronger contact shadow; fence posts
   every 64px joined; garden soil beds baked in ground chunk.
   v1012 Eron: outside much much better, still work. Live v1006
   FPS1-3, scale/seam/foundation/shadow, hero ghost/invisible,
   floating fence, invisible garden, side-bridge seam,
   minimap/label faults. Cached env-prop + label sprites (one
   blit, garden always drawn), hero alpha reset outside,
   front fence grounded .72, minimap roads clipped to district
   with every bridge path. Bridges v1011 kept: unwarped, x30,
   crossable, clear of hall/plaza building.
   v1011 Eron: wooden bridges were warped/unnatural, too few,
   not crossable, and the plaza-side bridge stuck to the hall.
   Root: the bridge sprite itself was a trapezoid and was drawn
   stretched wider than its own aspect. New unwarped parallel-
   rail bridge drawn at exact aspect, five crossings in every
   canal district (30 total: both plot gates, both garden paths
   and the avenue), stone approaches joining quarter streets,
   q3 hall moved north clear of deck/plaza, rails/water exact.
   Live v1004 faults also fixed: wide gate auto-return narrowed
   to a deliberate southward arch crossing, swept substep move
   cannot cross a fence from its line, street props off roads,
   uniform hero-behind fade with no transparent seam, fuller
   district gardens, low-FPS entity culling. Approved NEW 20x5,
   no city building, few ready, player builds rest, every plot
   natural/superb, district decor, 10 plots/district, connected
   distinct, gaps open, stage design at stage start, Clash
   five-stage, quality/FPS. v1010 Eron: outside getting better, make it much much
   better, still work. Frame truth: every building downscaled
   its atlas rect at high smoothing every frame, every plot
   blitted a 920x760 mostly-transparent fence canvas up to
   three times, and a perfScale flip rebuilt visible ground
   chunks inside the draw frame. Now each approved NEW piece
   (20 types x 5 stages) is pre-scaled once to its exact drawn
   city size and blitted 1:1, fence is four tight runs on the
   same collision line/depth, ground chunks fall back to the
   other cached scale while the exact scale builds in idle
   time, entity/quarter/NPC ranges follow the real camera,
   labels sit nearer their bodies, and district-specific
   baked ground detail (soft patches, flowers, pebbles) makes
   every region/plot natural without new frame entities.
   Approved NEW 20x5, no city building, few ready, player
   builds rest, every plot natural/superb, district decor,
   10 plots/district, connected distinct, gaps open, stage
   design at stage start, Clash 5-stage, quality/FPS.
   Bridges: the old sprite itself was diagonal/warped and its
   440px avenue deck ran into the hall beside the plaza; new
   straight natural wooden bridge (planks, posts, two rails,
   stone abutments), shorter decks clear of hall/fence, south
   landing gate in the next quarter fence, same 18 bridges.
   v1009 live v1001 faults still open: FPS 1-2, buildings
   large/pasted with seams, bright band and pink fringe, weak
   foundation/shadow, hero label/ring detached, empty-plot sign
   floating, bridge/water unseen, minimap/pill mismatch. Clean
   despilled v1009 atlas (pink edge eroded/feathered), city
   scale .72, irregular stone foundation apron + stronger
   directional contact shadow, soft road/threshold edges (no
   bright band), grounded two-post plot/bridge signs, larger
   brighter bridge deck + wider canal, pill synced every frame
   with minimap district/quarter, static entity list cached by
   camera cell and solid probes memoised per frame for FPS.
   Approved NEW 20x5, no city building, few ready, player
   builds rest, every plot natural/superb, district decor,
   10 plots/district, connected distinct, gaps open.
   v1008 live v1007 faults: FPS 0-1, oval plaza cut by
   rectangular floor pieces, rectangular lamp light, place pill
   stale across district seams while minimap moved, bridge
   landing fence, joystick jump at low FPS. Plaza is now an
   irregular stone city plaza with soft border, lamp light is
   round and smaller, pill/minimap share districtAt996, plot
   bridge gate gap matches deck+rails, and struggling frames
   cull soft decor/NPC radius and use half-res ground chunks
   (clarity returns with perfScale). Approved NEW 20x5, no city
   building, few ready, player builds rest, every plot natural/
   superb, district decor, 10 plots/district, connected distinct
   districts, gaps open, quality/FPS.
   v1007 depth truth at every plot position, city method:
   foundation/stage design/ground join, bridge deck and back
   fence are ground entities under the hero; house body, front
   fence and gate sign are front entities at their real base.
   Hero/NPC standing on a foundation, inside a frame/yard or
   crossing a bridge is no longer painted over by the whole
   plot/bridge canvas, and every one of the 20 types x 5 stages
   keeps its approved NEW piece, entrance and footprint.
   v1006 every construction stage of every one of the 20 new
   house types gets the city method at that stage, not the final
   house: stage1 low foundation footprint only, stage2 solid
   timber posts with the frame interior/entrance open, stage3
   own-wall footprint, stage4 roof/body footprint, stage5 final
   footprint. No invisible final-house wall around a foundation
   or frame, and no walking through drawn posts/walls. Ground
   join is stage-true too (no finished threshold/wall contact
   line before walls), hero-behind fade replaces the upper
   stage piece instead of painting over it, and click routing
   targets the drawn stage footprint. Approved NEW design, no
   Ash City building, few ready buildings, players build rest,
   every plot natural/superb, district decor, 10 plots/district,
   connected distinct districts, gaps open, quality/FPS.
   v1005 approved NEW stage truth for every one of 20 house types:
   stage1 foundation only (broken type1-3 fragments deleted),
   stage2 timber frame only (complete-house stage2 pieces deleted),
   stage3 own walls/door/windows under open frame, no roof leak,
   stage4 roof/body unfinished, stage5 complete decorated.
   Stage design shows only at that stage start; label/progress sit
   on the actual drawn stage height; hero readable behind every
   stage; old Ash City/settlement sprite atlas no longer loaded
   outside (no city building, lighter FPS); bridge deck exemption
   exactly to drawn rails, water beside closed. Few ready
   buildings, players build rest, every plot natural/superb,
   district decor, 10 plots/district, connected distinct
   districts, gaps open, quality/FPS.
   v1004 district gardens clear of player plots/roads/hall/civic bodies with 10 distinct ordered patterns (former ready-house clearings, few ready buildings, players build rest), entrance/hall props off streets, ground-chunk bounds culling + cached static prop entities for FPS. Approved NEW 20x5, no city building, every plot natural/superb, district decor, 10 plots/district, connected distinct districts, gaps open, quality/FPS. v1003 drawn-body truth + frame cut: cached exact ground-join (one blit, stone-ready keyed), soft-gradient upper fade (no horizontal transparent seam), fence fallback solid exactly where drawn, hall/plot/workshop/props/bridge never solid or walkable before their body is drawn (no invisible wall/deck). Approved NEW 20x5, no city building, few ready, player builds rest, every plot natural/superb, district decor, 10 plots/district, connected distinct districts, gaps open, quality/FPS. v1002 every plot position natural/superb: district yard beds+planting inside every fence (entrance/gate/gaps clear, exact prop collision), front fence canvas seated on its collision line (was drawn 130px north with clipped post tops), gate posts+lanterns, duplicate plot label deleted, dashed survey rectangle deleted for soil beds, builder present through construction, burnt prop sized/solid. Approved NEW 20x5, no city building, few ready, player builds rest, 10 plots/district, connected distinct districts, rich district decor, quality/FPS. v1001 live v1000 faults: FPS1, pasted scale/edge, gate transparent band, hero in facade, detached label, weak foundation/shadow, unclear empty plot, bridge unseen, floating fence pieces, disorderly decor. Root fixes: city-coordinated 0.8 scale, atlas diamond base is the foundation (second stone polygon deleted), stronger directional contact shadow + soil contact, footprint-only collision, upper-body-only fade, labels on measured roof, surveyed empty plot with corner flags/gate sign, grounded joined fence with internal fallback, ordered symmetric district decor, bridge sign on entry avenue, frame cost cut (cropped fence, culled props/labels/NPC, cached occupancy signature, medium smoothing). Approved NEW design 20x5, no city building, few ready, player builds rest. v1000 Eron approved NEW building design applied: 20 house types x 5 stages actual detailed pieces, magenta removed, tight body, city-method ground/foundation/shadow/depth/entrance/collision, no pasted picture, no Ash City building. Ready decorative houses deleted, few civic buildings only, players build rest; district decorative detail added. Every plot placement exact/natural/superb. v999 live v997 faults: feathered city-mask building bodies (no
   hard polygon pasted cut), partial roof/market pieces removed
   from decor scale, door-aligned plot paths, narrower ghost fade,
   straight-axis bridge + deck-only water exemption, upright fence
   sides, one label per text/frame, minimap tags deduped/not
   mirrored, exact ground-chunk blits (no stretched seam), solid/
   NPC/minimap caches for FPS. On the v998 tight-body redesign.
   Eron: houses/buildings exactly like the city, never a pasted
   picture. Root: sprite rects carried transparent margins, so
   bodies floated above base/shadow; v998 tight alpha bodies sit
   on stone foundation/threshold with directional shadow and
   real front env overlap, entrance clear. v997 live-fault stage: Eron order: delete the whole old outside city and redesign
   it from zero, exactly like Ash City and the three settlements,
   only better. The old 20480x20000 empty plot grid, its stacked
   legacy render/collision/interact layers and its disconnected
   roads/fences are deleted from the active game (their script tags
   are removed in index.html). What remains is the real systems:
   10 connected distinct housing districts, exactly 10 active plots
   and 10 decorative houses per district, 5 quarters with a real
   hall each, polished transparent city/settlement sprite houses
   and job tower, Clash-inspired five-stage construction where only
   the current stage design shows from that stage's first moment,
   workshop/carpenter/architect, return gate, central plaza,
   bridges over district canals, living NPCs and cats.
   One layout table drives ground, roads, paths, depth, labels,
   rings, collision, click routing, minimap and interaction, the
   same method as map-root-v820 for Ash City/settlements: cached
   ground chunks under separate depth entities, actual pieces at
   their real base with contact shadow, measured entrance notch
   open, whole drawn body solid, hero readable behind a building,
   gaps between houses and district seams open, no invisible wall,
   no extra button, no new SQL, Eron resources untouched,
   rich-city v291 NOT applied. */
(function(){
  const DW=4096,DH=4054,W=OUT_W,H=OUT_H;
  const CENTERS=[480,1240,2000,2760,3520];
  const CANAL_Y=2325;
  /* v1016 every district has its canal and five bridges: the
     old 6-district set left 4 districts bridgeless and cut the
     canal dead at seams. District identity stays in accent,
     garden, props and ground, not in a missing river. */
  const WATER_DISTRICTS=new Set([1,2,3,4,5,6,7,8,9,10]);
  const BRIDGES1011=[650,1370,DW/2,2726,3446];
  function bridgeKind1022(bx){
    return bx===DW/2?'avenue':
      (bx===1370||bx===2726)?'garden':'plot';}
  function bridgeGeom1011(bx){
    const kind1022=bridgeKind1022(bx);
    /* v1027 roles unmistakable at play scale: grand avenue,
       medium garden, narrow plot footbridge */
    return kind1022==='avenue'?
      {len:228,w:244,rail:94,half:110,kind:kind1022}:
      kind1022==='garden'?
      {len:204,w:196,rail:74,half:88,kind:kind1022}:
      {len:180,w:150,rail:54,half:68,kind:kind1022};
  }
  /* v1020 every bridge route joins real destinations: garden
     bridges street-to-street, avenue bridge avenue-to-avenue,
     plot bridges join public canal promenades outside the
     recessed q3/q4 canal fences to the garden bridges and
     both streets. The old plot-bridge approach ended inside
     the q4 yard, so crossing read as stuck inside a fence. */
  function bridgeRoute1020(d,bx){
    const r=rect996(d),cy=r.y+CANAL_Y,x=r.x+bx;
    const detour1020=d===8?(bx<DW/2?388:-388):0;
    if(bx===1370||bx===2726)
      return detour1020?
        [{x,y:cy-765},{x,y:cy+430},
         {x:x+detour1020,y:cy+430},
         {x:x+detour1020,y:cy+765}]:
        [{x,y:cy-765},{x,y:cy+765}];
    if(bx===DW/2)return[{x,y:cy-900},{x,y:cy+900}];
    const gardenX=r.x+(bx<DW/2?1370:2726);
    const south1020=detour1020?
      [{x:gardenX,y:cy+430},
       {x:gardenX+detour1020,y:cy+430},
       {x:gardenX+detour1020,y:cy+765}]:
      [{x:gardenX,y:cy+765}];
    return[{x:gardenX,y:cy-765},{x:gardenX,y:cy-110},
      {x,y:cy-110},{x,y:cy+110},{x:gardenX,y:cy+110},
      ...south1020];
  }
  const TEX={
    cityGrass:'assets/outside-ground-city-v990.webp',
    rootGrass:'assets/outside-ground-root-v990.webp',
    grainGrass:'assets/outside-ground-grain-v990.webp',
    ironGround:'assets/outside-ground-iron-v990.webp',
    stone:'assets/outside-ground-stone-v997.webp',
    water:'assets/outside-ground-water-v997.webp'};
  const DISTRICT_TEX=['rootGrass','grainGrass','ironGround',
    'ironGround','grainGrass','cityGrass','rootGrass','rootGrass',
    'ironGround','cityGrass'];
  const IDENTITY_PROP=['oak','flower','stone','stump','fence',
    'barrel','log','pine','flower','lantern'];
  const PROP_SIZE={oak:170,pine:165,stone:104,log:118,stump:92,
    bush:92,fence:118,lantern:104,bench:92,barrel:62,flower:84,
    grass:78,pebbles:70,burnt:150};
  const PROP_R={oak:24,pine:22,stone:30,log:34,stump:28,bush:18,
    fence:26,lantern:16,bench:28,barrel:24,flower:0,grass:0,
    pebbles:0,burnt:24};
  const TEXIMG={};
  for(const k in TEX)
    TEXIMG[k]=(typeof window!=='undefined'&&
      window.__outsideWarmImgs1114&&
      window.__outsideWarmImgs1114[TEX[k]])||
      (typeof loadPlate==='function'?
      loadPlate(new Image(),TEX[k],'high'):null);
  /* v1005 no Ash City/settlement building atlas outside: the old
     v989 city sprite sheet is not loaded here at all */
  const newMeta1000=typeof window!=='undefined'?
    window.__outsideNewHouses1000:null;
  const newImg1000=newMeta1000?
    ((typeof window!=='undefined'&&window.__outsideWarmImgs1114&&
      window.__outsideWarmImgs1114[newMeta1000.src])||
     (typeof loadPlate==='function'?
      loadPlate(new Image(),newMeta1000.src,'high'):null)):null;
  /* v1114 start outside plates at module init when the saved or
     current place is outside, never on the first draw frame */
  if(typeof plateReady==='function'&&
     ((typeof scene!=='undefined'&&scene==='outside')||
      (typeof S!=='undefined'&&S.pscene==='outside'))){
    for(const k1114 in TEXIMG)if(TEXIMG[k1114])plateReady(TEXIMG[k1114]);
    if(newImg1000)plateReady(newImg1000);
    if(typeof envAtlas!=='undefined')plateReady(envAtlas);
  }
  function newReady1000(){return !!(newImg1000&&newMeta1000&&
    typeof plateReady==='function'&&plateReady(newImg1000))}
  /* v1015 no bridge picture at all: the old sprite had a
     crossbar over its entrance, a baked oval shadow and stone
     slabs detached from the banks. Bridges are composed once
     as cached city-method pieces in drawBridge996 below. */
  const labelSeen999=new Set();
  const labelBoxes1018=[];
  /* v1117 body plates before banners: banners/signs
     (label999) are drawn by depth-sorted entities, so a hall
     banner north of an NPC claimed its row first and the NPC
     plate shifted one stack row (~80 screen px) above her
     measured head live v1116. Banner draws are now deferred
     to the end of drawOutside, after every body plate has
     claimed its exact head row; the banner then stack-shifts
     or hides around the body plate instead. */
  let deferBanners1117=false;
  const bannerQueue1117=[];
  /* v1118 body-plate displacement root, live v1117: Niloofar
     floated ~90-100 screen px above her head and right of her
     body while Kourosh sat near his, plates stair-stepped, no
     banner near. Two paths remained after v1116/v1117:
     (a) body-vs-body stack in depth order shifted the south
     NPC one row (-44 world = ~68 screen px at desktop zoom)
     because the collision box used SCREEN-pixel plate width
     and a 42px row height in WORLD coords unscaled by zoom
     -- anchors 38 world px apart (neighbour/keeper) collided
     in the box while their screen plates (59px apart, 26px
     tall) never overlap; (b) map-root flushLabels then
     clamp-shifted the queued plate up to 44 screen px.
     Now: collision boxes are zoom-scaled, body plates are
     deferred during the entity pass and placed nearest-first
     at the exact measured-head anchor or hidden that frame
     (never shifted sideways/up), signs/banners after them
     shift or hide, and flush never clamp-shifts a body. */
  let labelZoom1118=1;
  let deferBody1118=false;
  const bodyQueue1118=[];
  const signQueue1118=[];
  const labelBoxPool1041=[];
  function pushLabelBox1041(px,py,w){ /* v1041 pooled label boxes: a fresh [x,y,w] per sign per frame was outside FPS garbage */
    let b=labelBoxPool1041[labelBoxes1018.length];
    if(!b){b=[0,0,0];labelBoxPool1041.push(b)}
    b[0]=px;b[1]=py;b[2]=w;labelBoxes1018.push(b)}
  /* v1120 live v1119 region8 q4 FPS stable 6-7 standing and
     walking, buildings/cobbles/props/fence blurry: counted
     shipped work (Node probe, region8 q4) -- steady frame JS
     ~0.5-1.4ms, 50-67 drawImage, dest ~2.17M world px (2.8x
     view overdraw), zero canvas creations, zero chunk/variant
     rebuilds standing or walking; the v1119 40% variant source
     identity was cached, so no per-frame rebuild, but it plus
     'low' smoothing only bought blur (dest px unchanged) and
     FPS did not move. Reverted: full cached pieces blit again,
     smoothing medium while struggling, high sustained.
     Real periodic main-thread cost is the chunk build itself
     (one chunk counted ~3,800 fills + ~1,800 strokes + pattern
     fills): v1119 queue deadline 300ms and prefetch timeout
     still forced that build into busy frames. Chunk builds
     are idle-only now (visible ground still builds at most
     one per draw frame), prefetch is capped by the cache
     pixel budget so full-size chunks cannot evict/rebuild in
     a loop, and ground chunks stay full-size (half-size chunk
     blitted smoothing-off was the pixelated cobbles) unless
     perfScale collapses below .38. */
  function pieceSmoothing1120(){
    return typeof perfScale!=='undefined'&&perfScale<.62?
      'medium':'high';
  }
  let viewBox1028=null; /* v1028 label viewport clamp */
  const labelSprite1012=new Map();
  function label999(px,py,text,acc,size,noStack){
    if(deferBanners1117){bannerQueue1117.push(
      [px,py,text,acc,size,noStack]);return true}
    /* v1016 dedupe by text+place: text-only dedupe ate the
       second bridge/plot sign with the same words */
    const seenKey1016=text+'|'+Math.round(px/8)+','+
      Math.round(py/8);
    if(labelSeen999.has(seenKey1016))return;
    labelSeen999.add(seenKey1016);
    /* v1012 one cached label sprite blitted per frame: font
       measure + rounded plate + stroke for every sign every
       frame was outside FPS cost; plate stays glued to body */
    if(typeof document==='undefined'||!document.createElement){
      if(typeof label==='function')label(px,py,text,acc,size,noStack);
      return;
    }
    let fs=size||24;
    const key=fs+'|'+(acc||'')+'|'+text;
    let spr=labelSprite1012.get(key);
    if(!spr){
      const c=document.createElement('canvas');
      const g=c.getContext('2d');
      g.font='800 '+fs+'px Vazirmatn,Tahoma';
      let w=Math.ceil(g.measureText(text).width+fs*1.05);
      while(w>560&&fs>16){fs-=2;
        g.font='800 '+fs+'px Vazirmatn,Tahoma';
        w=Math.ceil(g.measureText(text).width+fs*1.05)}
      c.width=w+8;c.height=Math.ceil(fs*1.38)+8;
      const m=c.getContext('2d');
      m.font='800 '+fs+'px Vazirmatn,Tahoma';
      m.fillStyle='#1a1230e6';
      m.beginPath();
      if(m.roundRect)m.roundRect(4,4,w,fs*1.38,10);
      else m.rect(4,4,w,fs*1.38);
      m.fill();m.strokeStyle=acc||'#d4af37';m.lineWidth=2.5;
      m.stroke();m.fillStyle='#ffe9a8';m.textAlign='center';
      m.textBaseline='middle';
      m.fillText(text,c.width/2,4+fs*.72);
      spr={c,w,fs};labelSprite1012.set(key,spr);
      if(labelSprite1012.size>160)
        labelSprite1012.delete(labelSprite1012.keys().next().value);
    }
    /* v1105 live v1104: district/quarter banners still drew
       over the minimap, place pill and buildings, and labels
       overlapped. Root: the stack search ran BEFORE the
       viewport clamp, and the clamp had no vertical limit, so
       a banner whose body was above the screen was dragged
       down to top+54, detached, under the HUD, colliding with
       rows the search had already cleared. Now the safe band
       (below the top HUD, above joystick/buttons) is part of
       the search itself, collision is checked at the final
       clamped x, and a label with no free safe row hides this
       frame instead of covering HUD or another label; it
       returns as the hero walks it into the safe band. The
       hero name never hides. */
    const heroName1028=(typeof profileName!=='undefined'&&
      profileName)||(typeof S!=='undefined'&&S.heroName);
    const isHero1105=text===heroName1028;
    let lx1028=px;
    if(viewBox1028&&!isHero1105){ /* v1108 hero plate glued:
       viewport clamp never drags it off the head */
      lx1028=Math.max(viewBox1028[0]+spr.c.width/2+6,
        Math.min(viewBox1028[1]-spr.c.width/2-6,px));
      if(Math.abs(lx1028-px)>72&&!isHero1105)
        return false; /* edge label never clipped/detached */
    }
    const safeTop1105=viewBox1028?viewBox1028[2]+150:-1e9;
    const safeBot1105=viewBox1028?viewBox1028[3]-132:1e9;
    let ly=py,free1028=isHero1105; /* v1108 hero row is the
       head anchor itself, never a stack offset */
    for(const off1020 of(isHero1105?[]:
      [0,-44,-88,44,-132,88,-176,132,-220])){
      const cand1105=py+off1020;
      if(!isHero1105&&(cand1105<safeTop1105||
        cand1105>safeBot1105))continue;
      /* a body far outside the safe band hides rather than
         dragging its banner in detached over buildings */
      if(!isHero1105&&((py<safeTop1105&&cand1105-py>64)||
        (py>safeBot1105&&py-cand1105>64)))continue;
      if(!labelBoxes1018.some(b=>
        Math.abs(b[0]-lx1028)<(b[2]+
          spr.c.width/labelZoom1118)/2+8/labelZoom1118&&
        Math.abs(b[1]-cand1105)<40/labelZoom1118)){
        ly=cand1105;free1028=true;break}
    }
    if(!free1028&&!isHero1105)return false;
    if(!free1028&&viewBox1028)ly=Math.max(viewBox1028[2]+54,
      Math.min(viewBox1028[3]-8,ly));
    pushLabelBox1041(lx1028,ly,spr.c.width/labelZoom1118);
    const alpha1034=x.globalAlpha;x.globalAlpha=1;
    x.drawImage(spr.c,lx1028-spr.c.width/2,
      ly-(spr.fs||fs)*1.24-4);
    x.globalAlpha=alpha1034;return true; /* v1034 no save/restore per label */
  }
  /* v1107 one anchor for body/ring/name in the same frame:
     the hero plate is snapped to the exact anchor drawHero
     and the frame-start reserve box use (hero.x, hero.y-100,
     same bridge lift), so a stale or second caller can never
     queue the plate beside an entrance ring NE of the body.
     A far same-name remote plate is left alone. */
  function heroPlateAnchor1108(px,py){
    if(typeof hero==='undefined')return[px,py];
    if(Math.abs(px-hero.x)<=160&&
       Math.abs(py-(hero.y-100))<=160)
      return[hero.x,hero.y-100]; /* v1110 seated on the head, see index drawHero */
    return[px,py];
  }
  let prevLabel1028=null;
  function placeLabel1118(px,py,text,acc,size,noStack){
    /* v1118 exact-or-hide for body plates, shift-or-hide for
       signs; collision box zoom-scaled so screen plates that
       do not overlap never collide in world coords */
    const fs1105=size||25;
    let w1105=Math.min(560,text.length*fs1105*.62+fs1105);
    try{
      if(typeof x!=='undefined'&&x.measureText){
        const oldFont1105=x.font;
        x.font='800 '+fs1105+'px Vazirmatn,Tahoma';
        w1105=Math.min(560,x.measureText(text).width+
          fs1105*1.05);
        x.font=oldFont1105;
      }
    }catch(e){}
    const safeTop1105=viewBox1028?viewBox1028[2]+150:-1e9;
    const safeBot1105=viewBox1028?viewBox1028[3]-132:1e9;
    const wW1118=w1105/labelZoom1118;
    for(const off1105 of(noStack?[0]:[0,-44,44,-88,88])){
      const cand1105=py+off1105;
      if(cand1105<safeTop1105||cand1105>safeBot1105)continue;
      if((py<safeTop1105&&cand1105-py>64)||
        (py>safeBot1105&&py-cand1105>64))continue;
      if(!labelBoxes1018.some(b=>
        Math.abs(b[0]-px)<(b[2]+wW1118)/2+8/labelZoom1118&&
        Math.abs(b[1]-cand1105)<34/labelZoom1118)){
        pushLabelBox1041(px,cand1105,wW1118);
        return prevLabel1028(px,cand1105,text,acc,size,noStack);
      }
    }
    return false; /* body plate hides this frame, never floats */
  }
  function flushBody1118(){
    /* v1118 nearest body plate claims its exact head anchor
       first (hero already reserved); a farther plate whose
       exact row truly overlaps hides instead of stair-stepping
       above its body; signs then shift or hide around them */
    bodyQueue1118.sort((a,b)=>a[6]-b[6]);
    for(const q1118 of bodyQueue1118)
      try{placeLabel1118(q1118[0],q1118[1],q1118[2],q1118[3],
        q1118[4],q1118[5])}catch(e){}
    bodyQueue1118.length=0;
    signQueue1118.sort((a,b)=>a[6]-b[6]);
    for(const q1118 of signQueue1118)
      try{placeLabel1118(q1118[0],q1118[1],q1118[2],q1118[3],
        q1118[4],q1118[5])}catch(e){}
    signQueue1118.length=0;
  }
  if(typeof label==='function'){
    prevLabel1028=label;
    label=function(px,py,text,acc,size,noStack){
      /* v1028 hero/NPC/cat name plates are queued in world
         coords while bodies ride the deck camber: lift the
         plate by the same deck height or it detaches */
      if(typeof scene!=='undefined'&&scene==='outside'){
        const heroName1028=(typeof profileName!=='undefined'&&
          profileName)||(typeof S!=='undefined'&&S.heroName);
        if(text===heroName1028)
          [px,py]=heroPlateAnchor1108(px,py);
        py-=bridgeLift1025(px,py+((text===heroName1028||
          (typeof hero!=='undefined'&&px===hero.x&&
           Math.abs(py-(hero.y-100))<2))?100:110));
        /* v1105 NPC/cat/remote plates bypassed the label999
           stack, so a quarter/district banner and an NPC name
           drew over each other live. They now share the same
           boxes and safe band: shift to a free row or hide
           this frame; the hero name is already reserved at
           frame start and never hides. */
        if(text!==heroName1028&&deferBody1118){
          /* v1118 collect every non-hero plate during the
             entity pass; placement order is priority, not
             depth: body plates nearest-first exact-or-hide,
             then signs shift-or-hide (flushBody1118) */
          (noStack?bodyQueue1118:signQueue1118).push(
            [px,py,text,acc,size,noStack,
             typeof hero!=='undefined'?
               Math.hypot(px-hero.x,py-hero.y):0]);
          return true;
        }
        if(text!==heroName1028)
          return placeLabel1118(px,py,text,acc,size,noStack);
      }
      return prevLabel1028(px,py,text,acc,size,noStack);
    };
  }
  const hallsApi=typeof window!=='undefined'?
    window.__outsideQuarterHalls917:null;
  const detailApi=typeof window!=='undefined'?
    window.__outsideCityDetail946:null;
  const identityApi=typeof window!=='undefined'?
    window.__outsideDistricts911:null;
  const quartersApi=typeof window!=='undefined'?
    window.__outsideDistrictQuarters912:null;
  const heartsApi=typeof window!=='undefined'?
    window.__outsideQuarterHearts913:null;
  const keepersApi=typeof window!=='undefined'?
    window.__outsideQuarterKeepers914:null;

  function rect996(d){
    const col=(d-1)%5,row=Math.floor((d-1)/5);
    return{x:col*DW,y:row*DH,w:DW,h:DH};
  }
  const layoutCache997=new Map();
  function memo997(key,make){
    let v=layoutCache997.get(key);
    if(v===undefined){v=make();layoutCache997.set(key,v)}
    return v;
  }
  function districtAt996(px,py){
    const col=Math.min(4,Math.max(0,Math.floor(px/DW)));
    const row=py<DH?0:1;
    return row*5+col+1;
  }
  const quarterCache1050=[];
  function quarterAt996(px,py){
    const d=districtAt996(px,py),r=rect996(d);
    /* v1041 quarter territory is a band, not nearest centre:
       q4 entrance (centre+330) read as q5 in the header/minimap
       while its panel said q4 live */
    const q=Math.min(5,Math.max(1,
      Math.floor((py-r.y-100)/760)+1));
    /* v1050 FPS: pill sync asked this every frame and a fresh
       object was allocated each time; one cached object per
       district/quarter, name/identity unchanged */
    const key1050=(d-1)*5+(q-1);
    let out1050=quarterCache1050[key1050];
    if(!out1050){out1050={district:d,quarter:q,
      name:quartersApi&&quartersApi.names?
        quartersApi.names[d-1][q-1]:'محله '+fa(q)};
      quarterCache1050[key1050]=out1050}
    return out1050;
  }
  function plotPos996(d,p){
    const _k='plot'+d+','+p;
    const _hit=layoutCache997.get(_k);if(_hit)return _hit;
    const list=typeof canonicalPlots959==='function'?
      canonicalPlots959(d):[];
    const idx=list.indexOf(p);
    const r=rect996(d);
    const _v=idx<0?{x:r.x+DW/2,y:r.y+DH/2}:
      {x:r.x+(idx%2?3446:650),y:r.y+CENTERS[Math.floor(idx/2)]};
    layoutCache997.set(_k,_v);return _v;
  }
  function geom996(type){
    const t=newMeta1000&&newMeta1000.types?
      newMeta1000.types[Math.max(1,Math.min(20,type))-1]:null;
    if(t)return{spec:null,w:Math.round(t.w*.72),h:Math.round(t.h*.72),entrance:t.entrance,
      newDesign1000:true,scale1001:.72};
    return{spec:null,w:420,h:380,entrance:.5};
  }
  /* decorative houses: ten different polished pieces per district,
     district-specific order, the one 768px palace piece is reserved
     for player plots so lanes between houses stay truly open */
  const DECOR_TYPES=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,18,20];
  /* v999 types 15/17 are partial market/roof cuts: beside full
     city houses they broke scale and read as pasted fragments */
  function decorType996(d,slot){
    return DECOR_TYPES[(d*3+slot*7)%DECOR_TYPES.length];
  }
  function hall996(d,q){
    const _k='hall'+d+','+q;
    const _hit=layoutCache997.get(_k);if(_hit)return _hit;
    const r=rect996(d),cy=r.y+CENTERS[q-1];
    const old=hallsApi&&hallsApi.hall?null:null;
    const type=[14,15,12,18,11][(d+q)%5];
    const geo=geom996(type);
    let hx=r.x+DW/2,baseY=cy+150;
    /* v1011 q3 hall north of canal bridge/plaza, never stuck
       to the deck: base 275px north of canal centre */
    if(q===3&&WATER_DISTRICTS.has(d))baseY=cy+50;
    /* district 8 civic row: job tower + workshop flank the q4 hall,
       the return gate stands in the q5 centre, so the q5 hall takes
       the west house place and every body stays separate */
    if(d===8&&q===5)hx=r.x+1370;
    const name=hallsApi&&hallsApi.halls&&
      hallsApi.halls[(d-1)*5+q-1]?
      hallsApi.halls[(d-1)*5+q-1].name:
      'تالار محله '+fa(q);
    const service=hallsApi&&hallsApi.halls&&
      hallsApi.halls[(d-1)*5+q-1]?
      hallsApi.halls[(d-1)*5+q-1].service:name;
    const accent=hallsApi&&hallsApi.halls&&
      hallsApi.halls[(d-1)*5+q-1]?
      hallsApi.halls[(d-1)*5+q-1].accent:'#ffd75e';
    const _v={district:d,quarter:q,type,geo,spec:geo.spec,
      name,service,accent,x:hx,baseY,w:geo.w,h:geo.h,
      heart:{x:r.x+DW/2,y:cy},
      ring:{x:hx+(geo.entrance-.5)*geo.w,y:baseY+47}};
    layoutCache997.set(_k,_v);return _v;
  }
  function building996(d,q,side){
    const _k='bld'+d+','+q+','+side;
    const _hit=layoutCache997.get(_k);if(_hit)return _hit;
    const r=rect996(d),cy=r.y+CENTERS[q-1];
    const slot=(q-1)*2+(side>0?1:0);
    const type=decorType996(d,slot),geo=geom996(type);
    let bx=r.x+(side<0?1370:2726),baseY=cy+150;
    /* district 8: tower/workshop replace the q4 decorative pair and
       the q5 hall replaces the west house; three entrance/civic
       houses keep exactly ten decorative houses in the district */
    if(d===8&&q===4){
      if(side<0){bx=r.x+1080;baseY=r.y+246}
      else{bx=r.x+3016;baseY=r.y+246}
    }
    if(d===8&&q===5&&side<0){bx=r.x+DW/2;baseY=r.y+2450}
    const qname=quartersApi&&quartersApi.names?
      quartersApi.names[d-1][q-1]:'محله '+fa(q);
    const _v={district:d,quarter:q,side,north:side<0,type,geo,
      spec:geo.spec,specIndex956:type-1,x:bx,baseY,
      w:geo.w,h:geo.h,
      name:(side<0?'خانه‌باغ ':'آلاچیق ')+qname,
      ring:{x:bx+(geo.entrance-.5)*geo.w,y:baseY+42}};
    layoutCache997.set(_k,_v);return _v;
  }
  function entrance996(d){
    const r=rect996(d),top=d<=5;
    return{x:r.x+DW/2,y:top?r.y+DH-120:r.y+120,dir:top?-1:1};
  }
  function quarterEntrance996(d,q){
    const r=rect996(d);
    return{x:r.x+DW/2,y:r.y+CENTERS[q-1]+330};
  }
  function plaza996(d){
    const r=rect996(d);
    return{x:r.x+DW/2,y:r.y+1620};
  }
  function water996(d){
    if(!WATER_DISTRICTS.has(d))return[];
    const r=rect996(d);
    return[{t:'r',x:r.x,y:r.y+CANAL_Y-72,w:DW,h:144}];
  }
  function canalHalf997(px,d){
    /* v1027 a real meander, not a straight artificial band:
       two wavelengths in world x (seams stay joined), calmed
       near every bridge so the deck always spans the water
       and no entrance floods; draw and collision share this */
    const row=d>5?1:0;
    const lx=((px%DW)+DW)%DW;
    const near1027=Math.min(...BRIDGES1011.map(
      bx=>Math.abs(lx-bx)));
    const calm1027=Math.min(1,Math.max(.18,
      (near1027-120)/260));
    return 70+calm1027*(13*Math.sin(px*.0031+row*1.7)+
      6*Math.sin(px*.0097+row*2.3)+
      3*Math.sin(px*.021+row));
  }
  function bridgeReady996(){
    /* v1015 composed piece is drawn the same frame it collides,
       so there is no invisible deck and no waiting on a picture */
    return typeof document!=='undefined'&&
      !!document.createElement;
  }
  function onBridge996(px,py){
    if(!bridgeReady996())return false; /* v1003 no invisible deck */
    const d=districtAt996(px,py);
    if(!WATER_DISTRICTS.has(d))return false;
    const r=rect996(d),cy=r.y+CANAL_Y;
    const lx=px-r.x;
    for(const bx of BRIDGES1011){
      const g=bridgeGeom1011(bx);
      if(Math.abs(lx-bx)<=g.half) /* v1179 deck exemption to drawn deck edge (half), not rail: corners beside rail ends were invisible water on drawn boards */
        return Math.abs(py-cy)<g.len/2;
    }
    return false;
    /* v1005 deck exemption exactly to the drawn rails
       (avenue 112, plot 84): centre open, water beside the
       rails closed, no invisible water strip on the deck */
  }
  function inWater996(px,py){
    const d=districtAt996(px,py);
    if(!WATER_DISTRICTS.has(d))return false;
    const r=rect996(d);
    /* v1137 dock deck walkable over the lake water, water beside it closed */
    if(d===1&&Math.abs(px-1000)<46&&py>2158&&py<2374)return false;
    /* v1138 viewing deck walkable over the falls pool edge, water beside it closed */
    if(d===2&&Math.abs(px-5096)<46&&py>2158&&py<2330)return false;
    /* v1154 pier deck walkable over the shore water, water beside it closed */
    if(d===6&&Math.abs(px-1096)<46&&py>6212&&py<6428)return false;
    return Math.abs(py-(r.y+CANAL_Y))<canalHalf997(px,d)&&
      !onBridge996(px,py);
  }
  function props996(d,q){
    const _k='props'+d+','+q;
    const _hit=layoutCache997.get(_k);if(_hit)return _hit;
    const r=rect996(d),cy=r.y+CENTERS[q-1],out=[];
    const idType=IDENTITY_PROP[d-1];
    const add=(type,px,py,seed)=>{
      out.push({type,x:px,y:py,size:PROP_SIZE[type]||90,
        seed,r:PROP_R[type]||0,district:d,quarter:q})};
    const e=quarterEntrance996(d,q);
    /* v1004 entrance pair on the south shoulder, never standing
       in the avenue or quarter street it marks */
    const canalQ1011=q===3&&WATER_DISTRICTS.has(d);
    const edy=canalQ1011?-150:(q===5?-138:138);
    for(const s of[-1,1]){
      add('lantern',e.x+s*(canalQ1011?238:118),e.y+edy,
        d*1009+q*101+s);
      add('stone',e.x+s*(canalQ1011?330:178),
        e.y+edy+(q===5?-18:14),d*1013+q*103+s);
      add(idType,e.x+s*(canalQ1011?452:(q===5?360:248)),
        e.y+edy,d*1019+q*107+s);
      add('flower',e.x+s*(canalQ1011?392:(q===5?430:318)),
        e.y+edy+(q===5?0:18),d*1021+q*109+s);
    }
    const a=hall996(d,q);
    if(d===8){/* v1122 watchtower identity in the world: lookout
       pines, guard fence pieces and stone posts flank every hall,
       sparse separate entities with exact footprint collision */
      for(const s8 of[-1,1]){
        add('pine',a.x+s8*(a.w/2+196),a.baseY-6,d*3101+q*331+s8);
        add('fence',a.x+s8*(a.w/2+132),a.baseY+58,d*3107+q*337+s8);
        add('stone',a.x+s8*(a.w/2+248),a.baseY+66,d*3113+q*347+s8);
      }
    }
    if(d===1&&q===3){/* v1137 shrine grove oaks, clear of avenue/bridge/shrine */
      add('oak',1480,1976,113701);add('oak',1804,1976,113702);
      add('log',1560,2196,113703);add('flower',1728,2196,113704);}
    if(d===2&&q===3){/* v1138 gazebo garden oaks, clear of avenue/bridge/gazebo */
      add('oak',5576,1976,113801);add('oak',5900,1976,113802);
      add('bench',5656,2196,113803);add('flower',5824,2196,113804);}
    add('lantern',a.x-a.w/2-72,a.baseY+40,d*2101+q*223);
    add('flower',a.x+a.w/2+72,a.baseY+40,d*2101+q*223+19);
    add('bench',a.x-a.w/2-72,a.baseY+72,d*2101+q*223+38);
    add('barrel',a.x+a.w/2+72,a.baseY+72,d*2101+q*223+57);
    const DECOR1000=[
      ['oak','pine','bush','flower','log','grass'],
      ['flower','bush','oak','pebbles','grass','lantern'],
      ['stone','stump','pine','pebbles','log','barrel'],
      ['stone','burnt','pebbles','stump','grass','lantern'],
      ['flower','grass','fence','barrel','oak','bush'],
      ['pebbles','stone','grass','lantern','bench','flower'],
      ['oak','log','bush','flower','stone','grass'],
      ['pine','stone','lantern','bench','fence','grass'],
      ['flower','bush','lantern','grass','oak','pebbles'],
      ['stone','lantern','burnt','pebbles','flower','bench']];
    const dset=DECOR1000[d-1];
    /* v1004 district garden in the former ready-house clearings
       (x1370/2726), never inside a player plot/fence, avenue,
       quarter street, hall or civic body. Two ordered beds leave
       the clearing centre open for players; width, stagger and
       row rhythm differ in every district, so the decorative
       environment is district-specific, not one copied pattern. */
    for(const side of[-1,1]){
      const gx=r.x+(side<0?1370:2726);
      let spots=[];
      const width=[235,255,220,265,240,225,260,245,230,250][d-1];
      [-150,-82,-14,54,118].forEach((dy,i)=>{
        const yy=dy+(((d*(i+2))%3)-1)*10;
        const ww=width+(((d+i)%3)-1)*12;
        const stagger=((d+i)%2?18:-18);
        spots.push([-ww,yy+stagger],[ww,yy-stagger]);
      });
      /* district 8 civic bodies occupy the q4 clearings and the
         q5 hall the west clearing: gardens move into the open
         beds between those bodies, still clear of every plot */
      if(d===8&&q===4)
        spots=[[-150,-140],[-70,-140],[70,-140],[150,-140],
          [-150,-45],[150,-45],[-150,50],[-70,50],[70,50],
          [150,50]].map(sp=>[sp[0]+(side<0?300:-300),sp[1]]);
      if(d===8&&q===5&&side<0)
        spots=[[-260,-140],[310,-140],[-260,-55],[310,-55],
          [-260,30],[310,30],[-260,105],[310,105],
          [-260,150],[310,150]];
      spots.forEach((sp,i)=>{
        add(dset[(i+(side>0?3:0))%dset.length],
          gx+sp[0],cy+sp[1],
          d*4109+q*431+i*37+(side<0?0:97));
      });
      /* v1011 garden centre was empty: inner soft rows fill the
         beds while the garden bridge path stays open */
      const soft1011=['flower','grass','pebbles','bush'];
      [-205,-150,-118,118,150,205].forEach((dx,col)=>{
        [-118,-78,-38,0,42,78,118].forEach((dy,row)=>{
          if(Math.abs(dx)===205&&Math.abs(dy)>42)return;
          if(Math.abs(dx)===150&&dy!==0&&Math.abs(dy)!==78)
            return;
          add(soft1011[(d+q+col+row)%soft1011.length],
            gx+dx,cy+dy,d*5209+q*719+col*101+row*37+
            (side<0?0:53));
        });
      });
    }
    if(typeof canonicalPlots959==='function')
      for(const p of canonicalPlots959(d)){
        const pos=plotPos996(d,p);
        if(Math.abs(pos.y-cy)>1)continue;
        /* v1020 q4 bridge lane runs garden-side of the house:
           yard furniture on that side sits against the fence,
           never on the lane or its front connector */
        const q4Lane1020=q===4,west1020=pos.x-r.x<DW/2;
        add('lantern',pos.x-340,pos.y+150,d*3+p);
        add('bench',pos.x-(q4Lane1020&&!west1020?352:320),
          pos.y+80,d+p);
        if(q4Lane1020&&!west1020)out[out.length-1].size=76;
        add('barrel',pos.x+(q4Lane1020&&west1020?352:330),
          pos.y+86,d*7+p);
        add('lantern',pos.x-(q4Lane1020&&!west1020?352:152),
          pos.y+(q4Lane1020&&!west1020?150:232),d*17+p);
        if(q4Lane1020&&!west1020)out[out.length-1].size=88;
        add('lantern',pos.x+(q4Lane1020&&west1020?352:152),
          pos.y+(q4Lane1020&&west1020?150:232),d*19+p);
        if(q4Lane1020&&west1020)out[out.length-1].size=88;
        add('flower',pos.x+(q4Lane1020&&west1020?352:320),
          pos.y+170,d*23+p);
      }
    /* v1039 live bamboo/fence pole stood in the middle of a
       plot/path and west-bridge fence read invisible: solid
       props never stand on avenue, quarter street, bridge
       deck/approach, canal promenade or a plot gate path;
       they move to the shoulder where they are drawn solid */
    for(const pr of out){
      if(pr.r===0)continue;
      const canalY1039=r.y+CANAL_Y;
      const onBridge1039=BRIDGES1011.some(bx=>
        Math.abs(pr.x-(r.x+bx))<92&&
        Math.abs(pr.y-canalY1039)<830);
      const onProm1039=Math.abs(Math.abs(pr.y-canalY1039)-110)<58&&
        ((pr.x>r.x+560&&pr.x<r.x+1460)||
         (pr.x>r.x+2636&&pr.x<r.x+3536));
      const onAvenue1039=Math.abs(pr.x-(r.x+DW/2))<118;
      const onStreet1039=CENTERS.some(cy2=>
        Math.abs(pr.y-(r.y+cy2+330))<92);
      let onGate1039=false;
      if(typeof canonicalPlots959==='function')
        for(const pp of canonicalPlots959(d)){
          const pos=plotPos996(d,pp);
          if(Math.abs(pr.x-pos.x)<86&&
             pr.y>pos.y-40&&pr.y<pos.y+390)onGate1039=true;
        }
      if(onBridge1039||onProm1039)pr.y+=pr.y<canalY1039?-150:150;
      else if(onAvenue1039)pr.x+=pr.x<r.x+DW/2?-150:150;
      else if(onStreet1039)pr.y-=150;
      else if(onGate1039)pr.x+=pr.x<r.x+DW/2?-150:150;
    }
    /* v997 canal runs on the q3 street: no prop may stand in the
       water or on a bridge deck centre (that blocked the crossing
       live). Move it to the nearer bank, clear of the rails. */
    if(WATER_DISTRICTS.has(d)){
      const canalY=r.y+CANAL_Y;
      for(const pr of out){
        if(Math.abs(pr.y-canalY)>=196)continue;
        const nearBx1020=BRIDGES1011.reduce((a,b)=>
          Math.abs(pr.x-(r.x+b))<Math.abs(pr.x-(r.x+a))?b:a);
        const dx1020=pr.x-(r.x+nearBx1020);
        if(pr.r===0&&Math.abs(dx1020)>=104)continue;
        pr.y=canalY+(pr.y<canalY?-178:178);
        if(Math.abs(dx1020)<238)
          pr.x=r.x+nearBx1020+(dx1020<0?-300:300);
      }
    }
    if(d===8&&q===4){
      /* tower/workshop detour lane + verticals stay open:
         solid garden pieces move north into the beds */
      for(const pr of out){
        if(pr.r===0)continue;
        const lane1020=Math.abs(pr.y-(r.y+CANAL_Y+430))<64&&
          ((pr.x>r.x+1300&&pr.x<r.x+1830)||
           (pr.x>r.x+2260&&pr.x<r.x+2800));
        const vert1020=pr.y>r.y+CANAL_Y+380&&
          (Math.abs(pr.x-(r.x+1758))<64||
           Math.abs(pr.x-(r.x+2338))<64);
        if(lane1020||vert1020)pr.y-=132;
      }
    }
    layoutCache997.set(_k,out);return out;
  }
  function plazaProps996(d){
    const _k='plazaProps'+d;
    const _hit=layoutCache997.get(_k);if(_hit)return _hit;
    const p=plaza996(d),out=[],idType=IDENTITY_PROP[d-1];
    const add=(type,dx,dy,seed)=>out.push({type,x:p.x+dx,
      y:p.y+dy,size:PROP_SIZE[type]||90,seed,
      r:PROP_R[type]||0,district:d,quarter:0});
    add('stone',0,0,d*701);
    add('lantern',-190,70,d*703);add('lantern',190,70,d*705);
    add('bench',-300,120,d*707);add('bench',300,120,d*709);
    add(idType,-430,-40,d*711);add(idType,430,-40,d*713);
    add('flower',-260,-90,d*715);add('flower',260,-90,d*717);
    layoutCache997.set(_k,out);return out;
  }
  function entranceProps996(d){
    const _k='entrProps'+d;
    const _hit=layoutCache997.get(_k);if(_hit)return _hit;
    const e=entrance996(d),out=[],idType=IDENTITY_PROP[d-1];
    const add=(type,dx,dy,seed)=>out.push({type,x:e.x+dx,
      y:e.y+dy,size:PROP_SIZE[type]||90,seed,
      r:PROP_R[type]||0,district:d,quarter:0});
    for(const s of[-1,1]){
      add('stone',s*150,0,d*101+s);
      add('fence',s*238,10,d*103+s);
      add('lantern',s*104,34,d*107+s);
      add('flower',s*196,52,d*109+s);
      add(idType,s*330,20,d*111+s);
    }
    layoutCache997.set(_k,out);return out;
  }

  /* ---- adapt the surviving real-system APIs to the new map ---- */
  if(typeof plotPos==='function')plotPos=plotPos996;
  if(typeof districtRect==='function')districtRect=rect996;
  if(typeof outWater==='function')outWater=water996;
  if(typeof outOnBridge==='function')outOnBridge=onBridge996;
  if(typeof outInWater==='function')outInWater=inWater996;
  if(typeof outDistrictAt==='function')
    outDistrictAt=districtAt996;
  if(hallsApi){
    hallsApi.hall=hall996;
    hallsApi.props=(d,q)=>props996(d,q).slice(4,8);
    if(Array.isArray(hallsApi.halls))
      for(let d=1;d<=10;d++)for(let q=1;q<=5;q++)
        Object.assign(hallsApi.halls[(d-1)*5+q-1],hall996(d,q));
  }
  if(detailApi){
    detailApi.building=building996;
    if(Array.isArray(detailApi.quarters946))
      for(const qq of detailApi.quarters946){
        qq.buildings=[building996(qq.district,qq.quarter,-1),
          building996(qq.district,qq.quarter,1)];
        qq.courts=props996(qq.district,qq.quarter).slice(8,16);
        qq.garden=props996(qq.district,qq.quarter)
          .filter(p=>p.r===0);
        const r=rect996(qq.district);
        qq.neighbours.forEach((n,k)=>{
          const hx=r.x+DW/2+(k?430:-430);
          let hy=r.y+CENTERS[qq.quarter-1]+330;
          /* v997 q3 street is the canal: neighbours stand on the
             north bank, never in water or on the bridge deck */
          if(qq.quarter===3&&WATER_DISTRICTS.has(qq.district))
            hy=r.y+CANAL_Y-188;
          n.home=hx;n.homeY=hy;n.x=hx;n.y=hy;n.px=hx;n.py=hy;
          n.range=qq.quarter===3&&
            WATER_DISTRICTS.has(qq.district)?24:64;
        });
      }
  }
  if(identityApi){
    identityApi.entrance=entrance996;
    identityApi.props=d=>entranceProps996(d)
      .concat(plazaProps996(d));
    if(Array.isArray(identityApi.crossings956)){
      identityApi.crossings956.length=0;
      for(let row=0;row<2;row++)for(let col=0;col<4;col++)
        for(const cy of CENTERS)
          identityApi.crossings956.push({
            x:(col+1)*DW,y:row*DH+cy+330,
            left:row*5+col+1,right:row*5+col+2,vertical:true});
      for(let col=0;col<5;col++)
        identityApi.crossings956.push({x:col*DW+DW/2,y:DH,
          left:col+1,right:col+6,vertical:false});
    }
  }
  if(quartersApi){
    quartersApi.entrance=quarterEntrance996;
    quartersApi.props=props996;
    quartersApi.quarterAt=quarterAt996;
  }
  if(typeof window!=='undefined')
    window.__outsideQuarterAt912=quarterAt996;
  if(heartsApi)heartsApi.heart=(d,q)=>{
    const r=rect996(d);
    return{x:r.x+DW/2,y:r.y+CENTERS[q-1]}};
  if(keepersApi&&Array.isArray(keepersApi.keepers))
    for(const k of keepersApi.keepers){
      const a=hall996(k.district,k.quarter);
      const hx=a.ring.x+(k.quarter%2?152:-152);
      /* v997 keeper beside his hall entrance on open floor; the
         old +120 baseline put q3 keepers in the canal/bridge */
      const hy=a.baseY+92;
      k.home=hx;k.homeY=hy;k.x=hx;k.y=hy;k.px=hx;k.py=hy;
      k.range=28;
    }
  if(typeof npcs!=='undefined'&&Array.isArray(npcs))
    for(const n of npcs){
      if(n.scene!=='outside'||!n.b)continue;
      const id=n.b.id||'';
      let hx=null,hy=null;
      const stall=/^outside-stall-(\d+)$/.exec(id);
      const warden=/^outside-warden-(\d+)$/.exec(id);
      const residentD=/^outside-resident-district-(\d+)$/.exec(id);
      const residentP=/^outside-resident-plaza-(\d+)$/.exec(id);
      if(stall){
        const a=(+stall[1])*Math.PI/4;
        /* v997 keeper behind his own drawn stall counter */
        hx=W/2+Math.cos(a)*(520+138);
        hy=H/2+Math.sin(a)*(360+96);
        n.range=16;
      }else if(warden){
        const e=entrance996(+warden[1]);
        hx=e.x+180;hy=e.y+40;n.range=36;
      }else if(residentD){
        const p=plaza996(+residentD[1]);
        hx=p.x+330;hy=p.y+150;n.range=64;
      }else if(residentP){
        const a=(+residentP[1])*Math.PI/2+Math.PI/4;
        hx=W/2+Math.cos(a)*330;hy=H/2+Math.sin(a)*250;
        n.range=64;
      }
      if(hx!==null){
        n.home=hx;n.homeY=hy;n.x=hx;n.y=hy;n.px=hx;n.py=hy;
      }
    }
  if(typeof CATS!=='undefined'&&Array.isArray(CATS)){
    const spots=[
      [W/2-260,H/2+300,W/2-520,W/2+520,H/2-420,H/2+460],
      [W/2+820,H-760,W/2+420,W/2+1220,H-980,H-560],
      [W/2-320,H-300,W/2-640,W/2+640,H-560,H-180]];
    let ci=0;
    for(const c of CATS)if(c.scene==='outside'&&spots[ci]){
      const s=spots[ci++];
      c.home=[s[0],s[1]];c.box=[s[2],s[3],s[4],s[5]];
      c.x=s[0];c.y=s[1];c.tx=s[0];c.ty=s[1];
    }
  }
  if(typeof sceneSize==='function'){
    const prevSceneSize996=sceneSize;
    sceneSize=function(){
      return scene==='outside'?{w:W,h:H}:prevSceneSize996()};
  }
  if(typeof enterOutside==='function'){
    enterOutside=function(){
      travelTo('outside',W/2,H-860,'n');
      toast('🏡 بیرون شهر؛ برج تغییر شغل سمت چپ دروازه برگشت و کارگاه دارا و مهرا سمت راست آن است.');
      if(typeof loadOutsidePlots==='function')loadOutsidePlots();
    };
  }

  /* ---- ground: cached chunks, city/settlement method ---- */
  function texture996(name){
    /* v1143 live v1142: hero/bridges back but ground flat
       uniform green, no canal/cobble main view. Root: a
       plate whose decode() rejected was still marked ready,
       texture996 returned the broken image, fillTex996
       createPattern threw on the district texture -- the
       FIRST layer after base green -- so detail, cobble,
       plaza and canal never painted, the chunk never
       cached, and drawOutside catch filled the whole view
       flat #7fbc52 under the entities. A texture is only
       a texture when complete with real pixels. */
    const img=TEXIMG[name];
    return img&&img.complete&&img.naturalWidth>0&&
      typeof plateReady==='function'&&
      plateReady(img)?img:null;
  }
  let texSigCache1034={at:0,sig:''};
  function texSig996(){
    /* v1034 memoised: Object.keys+plateReady ran per chunk
       per frame in chunkSuffix (FPS) */
    const now1034=Date.now();
    if(now1034-texSigCache1034.at<400)
      return texSigCache1034.sig;
    const sig1034=Object.keys(TEXIMG).map(k=>{
      const o=TEXIMG[k];
      return o&&typeof plateReady==='function'&&
        plateReady(o)?'1':'0'}).join('');
    texSigCache1034={at:now1034,sig:sig1034};
    return sig1034;
  }
  const patternCache996=new WeakMap();
  function fillTex996(g,tile,x0,y0,x1,y1){
    /* v1143 texture layer isolated: a broken/undecoded tile
       returns false and NEVER throws, so detail, warm
       cobble and blue canal after it always paint exactly
       as the old ground; texture failure can neither skip
       nor cover them */
    if(!tile||!tile.complete||!(tile.naturalWidth>0))
      return false;
    try{
      if(g.createPattern){
        let pat=patternCache996.get(tile);
        if(!pat){pat=g.createPattern(tile,'repeat');
          if(pat)patternCache996.set(tile,pat)}
        if(pat){g.save();g.fillStyle=pat;
          g.fillRect(x0,y0,x1-x0,y1-y0);g.restore();return true}
      }
    }catch(e){return false}
    try{
      const tw=tile.width||512,th=tile.height||512;
      g.save();g.imageSmoothingEnabled=true;
      g.imageSmoothingQuality='high';
      for(let py=Math.floor(y0/th)*th;py<y1;py+=th)
        for(let px=Math.floor(x0/tw)*tw;px<x1;px+=tw)
          g.drawImage(tile,px,py,tw,th);
      g.restore();return true;
    }catch(e){try{g.restore()}catch(_e){}return false}
  }
  function roadDetail1111(g,x0,y0,x1,y1){
    /* v1111 live v1110: dirt/stone roads still read flat
       uniform beige -- the stone texture alone (alpha .86
       over #b3a284, absent until it decodes) carries no
       readable surface. Baked cobble joints, two-tone worn
       stones and pebbles inside the road clip, cached
       chunk, zero frame cost; warm/light only, never a
       dark oval pit, edges drawn after stay soft. */
    const stepX=94,stepY=58;
    for(let gy=Math.floor(y0/stepY)*stepY;gy<y1+stepY;gy+=stepY)
      for(let gx=Math.floor(x0/stepX)*stepX;gx<x1+stepX;gx+=stepX){
        let h=(Math.imul(gx,73856093)^Math.imul(gy,19349663)^
          0x1111)>>>0;
        const rowOff=((gy/stepY)%2)?47:0;
        const cx=gx+rowOff+((h%37)-18),cy=gy+((h>>7)%23)-11;
        const rx=34+((h>>11)%17),ry=19+((h>>17)%9);
        /* v1113 live v1112 road STILL pale flat cream: root was
           the pale stone texture (mean 193,146,103) at alpha .86
           over pale #b3a284 washing every cobble out; alpha
           raises alone could not fix it. Base is warm mid-brown
           now, texture alpha .55, cobbles near-opaque two-tone. */
        g.globalAlpha=((h>>5)%2)?.58:.52;
        g.fillStyle=((h>>5)%2)?'#e2cf9e':'#8a6f47';
        g.beginPath();
        [[-1,.12],[-.64,-.7],[-.1,-1],[.56,-.68],[1,.02],
         [.64,.74],[.02,1],[-.7,.64]].forEach((pt,i)=>{
          const qx=cx+pt[0]*rx,qy=cy+pt[1]*ry;
          i?g.lineTo(qx,qy):g.moveTo(qx,qy)});
        g.closePath();g.fill();
        g.globalAlpha=.85;g.strokeStyle='#4f3a22';
        g.lineWidth=5;g.lineJoin='round';g.stroke();
        if(h%2){g.globalAlpha=.52;g.strokeStyle='#fff3d0';
        g.lineWidth=2.6;g.beginPath();
        g.moveTo(cx-rx*.55,cy-ry*.42);
        g.lineTo(cx+rx*.3,cy-ry*.62);g.stroke();} /* v1127 highlight on alternate cobbles: fewer strokes per chunk build */
        if(h%100<64){
          g.globalAlpha=.85;g.fillStyle='#6b5233';
          for(let i=0;i<3;i++){
            const sx=cx+((h>>(i*3+2))%49)-24;
            const sy=cy+((h>>(i*4+1))%25)-12;
            g.beginPath();g.moveTo(sx-8,sy);
            g.lineTo(sx,sy-5.5);g.lineTo(sx+8,sy);
            g.lineTo(sx,sy+5.5);g.closePath();g.fill();
            /* v1127 pebble inner highlight fill deleted: chunk
               painter cost halved on pebbles, look unchanged at
               play scale, entry batch builds faster */
          }
        }
      }
    g.globalAlpha=1;
  }
  function edgeWave1123(t,seed){
    /* v1123 live v1122 rectangular seams: the stone rect clip +
       straight 13px/5px edge strokes printed a ruler line where
       road met grass, and the 64px kerb/fringe repeated like
       ticks. Edge is now a world-space wave (same value in every
       chunk that draws this road, so chunk borders agree) with
       broken segmented shading and varied kerb/tufts. */
    return 7*Math.sin(t*.011+seed)+5*Math.sin(t*.023+seed*1.7)+
      3*Math.sin(t*.047+seed*2.3);
  }
  function stone996(g,x0,y0,x1,y1){
    const ax0=Math.min(x0,x1),ax1=Math.max(x0,x1);
    const ay0=Math.min(y0,y1),ay1=Math.max(y0,y1);
    const vert=(ay1-ay0)>=(ax1-ax0);
    const seedA=vert?ax0*.013:ay0*.017,seedB=vert?ax1*.019:ay1*.023;
    const edgePt=(side,t)=>{
      const w=edgeWave1123(t,side?seedB:seedA);
      return vert?[ (side?ax1:ax0)+w,t ]:[ t,(side?ay1:ay0)+w ];
    };
    const t0=vert?ay0:ax0,t1=vert?ay1:ax1;
    g.save();g.beginPath();
    for(let t=t0;t<=t1;t+=32){const pt=edgePt(0,t);
      t===t0?g.moveTo(pt[0],pt[1]):g.lineTo(pt[0],pt[1]);}
    {const pt=edgePt(0,t1);g.lineTo(pt[0],pt[1]);}
    for(let t=t1;t>=t0;t-=32){const pt=edgePt(1,t);
      g.lineTo(pt[0],pt[1]);}
    {const pt=edgePt(1,t0);g.lineTo(pt[0],pt[1]);}
    g.closePath();g.clip();g.fillStyle='#9c8464';
    g.fillRect(ax0-18,ay0-18,ax1-ax0+36,ay1-ay0+36);
    g.globalAlpha=.55; /* v1113 pale texture no longer washes road */
    fillTex996(g,texture996('stone'),ax0-60,ay0-60,ax1+60,ay1+60);
    roadDetail1111(g,ax0,ay0,ax1,ay1);
    g.globalAlpha=1;g.restore();
    /* broken dirt shading along the wavy edge, gaps included:
       never one straight light/dark ruler line again */
    g.save();g.lineJoin='round';g.lineCap='round';
    for(const side of[0,1]){
      for(let t=Math.floor(t0/56)*56;t<t1;t+=56){
        let h=(Math.imul(Math.round(t),2654435761)^
          Math.imul(side?ax1:ax0,40503)^0x1123)>>>0;
        if(h%4===0)continue; /* gap in the shading */
        const a=edgePt(side,t+4),b=edgePt(side,t+34+(h%17));
        const inw=vert?(side?-7:7):0,iny=vert?0:(side?-7:7);
        g.strokeStyle='rgba(84,66,38,'+(.16+(h%3)*.07)+')';
        g.lineWidth=8+(h%5);g.beginPath();
        g.moveTo(a[0]+inw,a[1]+iny);g.lineTo(b[0]+inw,b[1]+iny);
        g.stroke();
        if(h%3===0){ /* worn light patch inside, occasional */
          g.strokeStyle='rgba(255,244,205,.13)';g.lineWidth=4;
          g.beginPath();
          g.moveTo(a[0]+inw*2.2,a[1]+iny*2.2);
          g.lineTo(b[0]+inw*2.2,b[1]+iny*2.2);g.stroke();}
      }
    }
    /* varied kerb stones + grass fringe on the wavy edge:
       world-deterministic spacing/size/lean, some missing, so
       chunk borders agree and nothing repeats like ticks */
    const kerb1123=(ex,ey,h)=>{
      const sc=.5+((h>>7)%95)/100,rot=((h>>13)%41-20)*.022; /* v1124 fringe was near-identical tufts in regular rows: scale/lean spread doubled */
      g.save();g.translate(ex,ey);g.rotate(rot);g.scale(sc,sc);
      g.fillStyle=['#8a7350','#77603f','#97835e','#6e5a3e'][h%4];
      g.beginPath();g.moveTo(-14,3);g.lineTo(-7,-7);
      g.lineTo(6,-8);g.lineTo(15,1);g.lineTo(6,8);
      g.lineTo(-8,7);g.closePath();g.fill();
      g.fillStyle='rgba(255,243,208,.32)';
      g.beginPath();g.moveTo(-8,-2);g.lineTo(0,-7);
      g.lineTo(9,-3);g.lineTo(0,0);g.closePath();g.fill();
      const tufts=h%9; /* v1124 0..8 blades, clumps and bare gaps */
      g.lineCap='round';
      for(let i=0;i<tufts;i++){
        g.strokeStyle=['#4a7a34','#5d8a3c','#6da34a','#87a04a'][(h>>i)%4];
        const bx=-14+i*3.6+((h>>(i+3))%9)-4,
          lean=((h>>(i+6))%23)-11;
        g.lineWidth=1.7+((h>>(i+1))%3)*.8;
        g.beginPath();g.moveTo(bx,6);
        g.quadraticCurveTo(bx+lean*.4,-3,bx+lean,
          -7-((h>>(i+9))%15));
        g.stroke();}
      g.restore();};
    for(const side of[0,1]){
      /* v1126 fringe still read as a repeating scallop row: the
         64px lattice survived jitter. Walk with hash-variable
         steps 34..118 from a world anchor, same in every chunk. */
      let t=Math.floor(t0/512)*512;
      for(let k=0;t<t1&&k<400;k++){
        let h=(Math.imul(Math.round(t),73856093)^
          Math.imul(side?ax1:ax0,19349663)^0x1126)>>>0;
        t+=34+(h%85);
        if(t<t0)continue;
        if(h%5===0||h%7===3)continue; /* broken rows: two gap rhythms */
        const pt=edgePt(side,t);
        const outD1124=2+(h>>17)%11;const out=vert?(side?outD1124:-outD1124):0,outy=vert?0:(side?outD1124:-outD1124);
        kerb1123(pt[0]+out,pt[1]+outy,h);
      }
    }
    g.restore();
  }
  function stonePath1017(g,cx,y0,y1,half0,half1){
    /* v1017 tapered bridge approach: wide only where it meets
       the deck, narrowing into the street/garden so the stone
       never reads as a rectangular slab stuck to the bridge */
    g.save();g.beginPath();
    g.moveTo(cx-half0,y0);g.lineTo(cx+half0,y0);
    g.lineTo(cx+half1,y1);g.lineTo(cx-half1,y1);
    g.closePath();g.clip();g.fillStyle='#9c8464';
    g.fillRect(cx-Math.max(half0,half1),Math.min(y0,y1),
      Math.max(half0,half1)*2,Math.abs(y1-y0));
    g.globalAlpha=.55; /* v1113 pale texture no longer washes road */
    fillTex996(g,texture996('stone'),
      cx-Math.max(half0,half1)-60,Math.min(y0,y1)-60,
      cx+Math.max(half0,half1)+60,Math.max(y0,y1)+60);
    roadDetail1111(g,cx-Math.max(half0,half1),Math.min(y0,y1),
      cx+Math.max(half0,half1),Math.max(y0,y1));
    g.globalAlpha=1;g.restore();
    g.save();g.lineJoin='round';g.lineCap='round';g.setLineDash([30,20]); /* v1123 broken edge, no straight ruler line */
    /* v1039 approach joins deck/street: side edges only, no
       cut line across the join */
    for(const [col1039,lw1039] of
      [['rgba(84,66,38,.38)',11],['rgba(255,244,205,.18)',4]]){
      g.strokeStyle=col1039;g.lineWidth=lw1039;g.beginPath();
      g.moveTo(cx-half0,y0);g.lineTo(cx-half1,y1);
      g.moveTo(cx+half0,y0);g.lineTo(cx+half1,y1);g.stroke();}
    g.restore();
  }
  function stoneLane1020(g,x0,x1,cy,half0,half1){
    /* v1020 horizontal twin of the tapered bridge approach:
       the q4 landing connector and front-gate connector join
       the side lane without a rectangular slab edge */
    g.save();g.beginPath();
    g.moveTo(x0,cy-half0);g.lineTo(x1,cy-half1);
    g.lineTo(x1,cy+half1);g.lineTo(x0,cy+half0);
    g.closePath();g.clip();g.fillStyle='#9c8464';
    g.fillRect(Math.min(x0,x1),cy-Math.max(half0,half1),
      Math.abs(x1-x0),Math.max(half0,half1)*2);
    g.globalAlpha=.55; /* v1113 pale texture no longer washes road */
    fillTex996(g,texture996('stone'),
      Math.min(x0,x1)-60,cy-Math.max(half0,half1)-60,
      Math.max(x0,x1)+60,cy+Math.max(half0,half1)+60);
    roadDetail1111(g,Math.min(x0,x1),cy-Math.max(half0,half1),
      Math.max(x0,x1),cy+Math.max(half0,half1));
    g.globalAlpha=1;g.restore();
    g.save();g.lineJoin='round';g.lineCap='round';g.setLineDash([30,20]); /* v1123 broken edge, no straight ruler line */
    for(const [col1039,lw1039] of
      [['rgba(84,66,38,.38)',11],['rgba(255,244,205,.18)',4]]){
      g.strokeStyle=col1039;g.lineWidth=lw1039;g.beginPath();
      g.moveTo(x0,cy-half0);g.lineTo(x1,cy-half1);
      g.moveTo(x0,cy+half0);g.lineTo(x1,cy+half1);g.stroke();}
    g.restore();
  }
  function plazaPath1008(g,cx,cy,rx,ry){
    /* v1008 natural stone plaza, city method: irregular diamond
       court with soft corners, never a flat oval pasted on grass */
    const pts=[[-1,-.08],[-.78,-.52],[-.38,-.86],[.04,-1],
      [.46,-.9],[.84,-.58],[1,-.16],[.9,.34],[.52,.8],
      [.08,1],[-.4,.9],[-.84,.48],[-.96,.18]];
    g.beginPath();
    pts.forEach((pt,i)=>{
      const px=cx+pt[0]*rx,py=cy+pt[1]*ry;
      i?g.lineTo(px,py):g.moveTo(px,py);
    });
    g.closePath();
  }
  function stonePlaza1008(g,cx,cy,rx,ry,vx0,vy0,vx1,vy1){
    /* v1020 plaza reads before its texture decodes: the old
       texture-only fill left flat grass where the court and
       its street joins should be */
    g.save();plazaPath1008(g,cx,cy,rx,ry);g.clip();
    g.fillStyle='#9c8464';
    g.fillRect(cx-rx,cy-ry,rx*2,ry*2);
    g.globalAlpha=.55; /* v1113 pale texture no longer washes road */
    fillTex996(g,texture996('stone'),
      Math.max(cx-rx,vx0),Math.max(cy-ry,vy0),
      Math.min(cx+rx,vx1),Math.min(cy+ry,vy1));
    roadDetail1111(g,Math.max(cx-rx,vx0),Math.max(cy-ry,vy0),
      Math.min(cx+rx,vx1),Math.min(cy+ry,vy1));
    g.globalAlpha=1;g.restore();
    g.save();plazaPath1008(g,cx,cy,rx,ry);
    g.strokeStyle='rgba(92,74,48,.55)';g.lineWidth=14;
    g.stroke();
    /* v1013 no inner oval ring: irregular stone joints */
    g.save();plazaPath1008(g,cx,cy,rx*.94,ry*.94);g.clip();
    g.strokeStyle='rgba(92,74,48,.26)';g.lineWidth=4;
    g.lineCap='round';
    for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++){
      const jx=cx+j*rx/3.4+((i*37+j*17)%29)-14;
      const jy=cy+i*ry/4.4+((j*31+i*13)%21)-10;
      g.beginPath();g.moveTo(jx-52,jy);
      g.lineTo(jx+52,jy+((i+j)%3-1)*7);g.stroke();
      g.beginPath();g.moveTo(jx+((i*19)%17)-8,jy-34);
      g.lineTo(jx+((j*23)%17)-8,jy+34);g.stroke();
    }
    g.restore();g.restore();
  }
  const GROUND_TINT1010=['#2f6b2e','#8a9a3a','#7a6a4a',
    '#5a4632','#a8a04a','#4a7a3a','#2e5c34','#3f7040',
    '#6a5a44','#557a44'];
  const GROUND_SPECK1010=['#ffd75e','#ffb7d5','#ffffff',
    '#c9b18a','#e8d8a8','#ff9a7a','#bfefff','#ffd75e',
    '#d8c9a8','#ffe9a8'];
  function groundDetail1010(g,d,x0,y0,x1,y1){
    /* v1010 baked district ground life: deterministic soft
       patches + flower/pebble speckles in the cached chunk,
       under roads/paths/plaza/canal, so the environment is
       rich and district-specific at zero frame cost */
    g.save();g.beginPath();g.rect(x0,y0,x1-x0,y1-y0);g.clip();
    /* v1021 ungridded: row offset + wide jitter + fewer,
       fainter patches -- the old 144px lattice read as
       regular oval spots across the grass */
    const step=176;
    for(let gy=Math.floor((y0-460)/step)*step;gy<y1+460;gy+=step)
      for(let gx=Math.floor((x0-460)/step)*step;gx<x1+460;gx+=step){ /* v1125 live v1124 rectangular grass patches remained: v1124 expanded the patch loop by one 176px step but the large radial scale reaches prx*2.6+30 ~= 404px, so tails centred 176-404px outside a chunk were missing inside it while the neighbour chunk painted them -- a straight tone cut exactly on the chunk border. Loop now expands 460px, past the largest radius, same world blob in every chunk */
        let h=(Math.imul(gx,73856093)^Math.imul(gy,19349663)^
          Math.imul(d,83492791))>>>0;
        const rowOff=((gy/step)%2)?88:0;
        const px=gx+rowOff+((h%173)-52),
          py=gy+((h>>7)%157)-18;
        if(h%100<52){
          /* v1110 live v1109: south ground read flat uniform
             green/beige -- the v1041 anti-pit fix had faded
             patches to alpha .006, invisible. Patches are
             two-tone now (sunlit pale / district tint) at a
             readable alpha, irregular polygon, never a dark
             oval pit; baked in the cached chunk, zero frame
             cost, and roads/plaza drawn after cover them. */
          const sunlit1110=((h>>11)%2)===0;
          /* v1124 live v1123 rectangular lighter/darker grass
             patches with right-angle seams: root was this hard
             8-gon polygon at alpha .13/.10 clipped by the chunk
             rect. Variation is now three soft radial scales in
             world space (large meadow tone, mid patch, small
             worn spot), gradient to zero at every edge, so tone
             crosses chunk/district borders with no seam, strip
             or straight edge anywhere; baked, zero frame cost. */
          const prx=58+((h>>13)%86),pry=24+((h>>19)%36);
          const tone1124=sunlit1110?'207,232,154':
            ({'#2f6b2e':'47,107,46','#8a9a3a':'138,154,58',
             '#7a6a4a':'122,106,74','#5a4632':'90,70,50',
             '#a8a04a':'168,160,74','#4a7a3a':'74,122,58',
             '#2e5c34':'46,92,52','#3f7040':'63,112,64',
             '#6a5a44':'106,90,68','#557a44':'85,122,68'}
             [GROUND_TINT1010[d-1]]||'63,112,64');
          for(const sc1124 of[2.6,1.5,.8]){
            const rx1124=prx*sc1124,ry1124=pry*sc1124;
            const ox1124=px+((h>>(sc1124>2?3:sc1124>1?9:15))%61)-30;
            const oy1124=py+((h>>(sc1124>2?5:sc1124>1?11:17))%41)-20;
            g.save();g.translate(ox1124,oy1124);
            g.scale(1,ry1124/rx1124);
            const gr1124=g.createRadialGradient&&
              g.createRadialGradient(0,0,rx1124*.08,0,0,rx1124);
            if(gr1124&&gr1124.addColorStop){
              const a1124=(sunlit1110?.10:.085)/sc1124;
              gr1124.addColorStop(0,'rgba('+tone1124+','+a1124+')');
              gr1124.addColorStop(.62,'rgba('+tone1124+','+
                (a1124*.55)+')');
              gr1124.addColorStop(1,'rgba('+tone1124+',0)');
              g.fillStyle=gr1124;g.beginPath();
              g.arc(0,0,rx1124,0,7);g.fill();
            }g.restore();}
          g.globalAlpha=.34;g.strokeStyle=GROUND_TINT1010[d-1];
          g.lineCap='round';
          for(let i=0;i<7;i++){
            const tx=px+((h>>(i*4+3))%97)-48;
            const ty=py+((h>>(i*5+1))%43)-21;
            g.lineWidth=1.8+((h>>(i+2))%3)*.7;
            g.beginPath();g.moveTo(tx,ty+6);
            g.quadraticCurveTo(tx+((h>>i)%9)-4,ty-2,
              tx+((h>>(i+4))%15)-7,ty-7-((h>>(i+6))%9));
            g.stroke();}
        }
        /* v1128 live grass uniform flat textureless, tufts same
           shape: baked blade clusters per cell, count/height/lean/
           width/colour all hash-varied (some cells bare, some
           dense, dry blades mixed), world-deterministic so chunk
           borders agree, under roads, zero frame cost. ~7 strokes
           per 176px cell keeps chunk build near v1127 cost. */
        {
          const blades1128=h%15; /* 0..14, bare cells included */
          g.lineCap='round';
          for(let i=0;i<blades1128;i++){
            const bx=px+((h>>(i%9+2))%151)-75+
              ((i*37)%29)-14;
            const by=py+((h>>(i%7+4))%91)-45;
            const bh=6+((h>>(i%11+1))%17);
            const lean1128=((h>>(i%8+5))%29)-14;
            g.globalAlpha=.34+((h>>(i%5))%4)*.11;
            g.strokeStyle=['#3f7a2e','#548c36','#6da34a',
              '#87a04a','#a8a04a'][(h>>(i%6+3))%5];
            g.lineWidth=1.4+((h>>(i%4+2))%3)*.9;
            g.beginPath();g.moveTo(bx,by);
            g.quadraticCurveTo(bx+lean1128*.35,by-bh*.6,
              bx+lean1128,by-bh);
            g.stroke();}
          if(h%100<18){ /* worn earth spot, soft, occasional */
            g.globalAlpha=.10;g.fillStyle='#8a7350';
            g.beginPath();
            g.ellipse(px+((h>>9)%81)-40,py+((h>>13)%51)-25,
              16+(h>>17)%22,7+(h>>21)%9,((h>>25)%7)*.4,0,7);
            g.fill();}
        }
        if(h%100<34){
          g.globalAlpha=.75;
          g.fillStyle=GROUND_SPECK1010[d-1];
          for(let i=0;i<5;i++){
            const sx=px+((h>>(i*3))%61)-30;
            const sy=py+((h>>(i*4+2))%35)-17;
            g.beginPath();g.moveTo(sx-3.4,sy);
            g.lineTo(sx-1,sy-2.2);g.lineTo(sx+2.6,sy-1.4);
            g.lineTo(sx+3.4,sy+1.2);g.lineTo(sx,sy+2.2);
            g.closePath();g.fill();
          }
        }
      }
    g.restore();g.globalAlpha=1;
  }
  function bedPath1020(g,cx,cy,rx,ry){
    const pts=[[-.72,-1],[.18,-.94],[.82,-.62],[1,.08],
      [.7,.78],[.05,1],[-.76,.72],[-1,-.12]];
    g.beginPath();
    pts.forEach((pt,i)=>{
      const px=cx+pt[0]*rx,py=cy+pt[1]*ry;
      i?g.lineTo(px,py):g.moveTo(px,py)});
    g.closePath();
  }
  function bakeSoftProp1021(g,pr){
    /* v1021 soft ground cover (flower/grass/pebbles, no
       collision) baked into the cached ground chunk: half
       the frame entities were these blitted every frame.
       Solid props stay depth entities with exact collision. */
    if(!fenceReady996()||typeof ENV_TYPES==='undefined'||
       ENV_TYPES[pr.type]===undefined)return false;
    const size=Math.round(pr.size),idx=ENV_TYPES[pr.type];
    g.save();
    g.fillStyle='rgba(14,20,8,.07)'; /* v1039 soft prop shadow not a pit */
    g.beginPath();
    g.moveTo(pr.x-size*.30,pr.y+2);
    g.lineTo(pr.x+size*.34,pr.y);
    g.lineTo(pr.x+size*.42,pr.y+8);
    g.lineTo(pr.x-size*.16,pr.y+10);
    g.closePath();g.fill();
    g.imageSmoothingEnabled=true;
    g.imageSmoothingQuality='medium';
    g.drawImage(envAtlas,(idx%7)*256,Math.floor(idx/7)*256,
      256,256,pr.x-size/2,pr.y-size*.89,size,size);
    g.restore();return true;
  }
  function renderGround996(g,vx0,vy0,vx1,vy1){
    /* v1004 bounds-culled chunk build: a 1024 chunk never pays
       pattern fills for avenues, streets, plazas, paths, yards
       or canal outside it (chunk build was the FPS cliff);
       clamped rects keep identical pattern phase and visuals */
    const hit1004=(x0,y0,x1,y1)=>x1>vx0&&x0<vx1&&y1>vy0&&y0<vy1;
    g.fillStyle='#79b84a';g.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);
    for(let d=1;d<=10;d++){
      const r=rect996(d);
      const ix0=Math.max(r.x,vx0),iy0=Math.max(r.y,vy0);
      const ix1=Math.min(r.x+r.w,vx1),iy1=Math.min(r.y+r.h,vy1);
      if(ix1<=ix0||iy1<=iy0)continue;
      g.save();g.beginPath();g.rect(ix0,iy0,ix1-ix0,iy1-iy0);
      g.clip();
      g.fillStyle=GROUND_TINT1010[d-1];
      g.globalAlpha=.07;g.fillRect(ix0,iy0,ix1-ix0,iy1-iy0); /* v1039 live black pit spots: tint halved again */
      g.globalAlpha=.88; /* v1139 restored v1128 district texture strength */
      fillTex996(g,texture996(DISTRICT_TEX[d-1]),
        ix0,iy0,ix1,iy1);
      g.globalAlpha=1;g.restore();
      try{groundDetail1010(g,d,ix0,iy0,ix1,iy1)}catch(e){} /* v1143 detail fault never skips cobble/canal */
      const ax=r.x+DW/2;
      /* main avenue + quarter streets: one continuous network,
         extended past every join and across district seams */
      if(hit1004(ax-85,r.y-60,ax+85,r.y+r.h+60))
        stone996(g,ax-85,Math.max(r.y-60,vy0-60),ax+85,
          Math.min(r.y+r.h+60,vy1+60));
      for(const cy of CENTERS){
        const sy=r.y+cy+330;
        if(hit1004(r.x-60,sy-75,r.x+r.w+60,sy+75))
          stone996(g,Math.max(r.x-60,vx0-60),sy-75,
            Math.min(r.x+r.w+60,vx1+60),sy+75);
      }
      if(hit1004(r.x-60,r.y-75,r.x+r.w+60,r.y+75))
        stone996(g,Math.max(r.x-60,vx0-60),r.y-75,
          Math.min(r.x+r.w+60,vx1+60),r.y+75);
      /* district plaza */
      const p=plaza996(d);
      if(hit1004(p.x-520,p.y-300,p.x+520,p.y+300))
        stonePlaza1008(g,p.x,p.y,520,300,vx0,vy0,vx1,vy1);
      /* v1027 garden joined to plaza, and the avenue never
         dead-ends at a hall: stone bypass lanes flank the
         q3/q4 halls from bridge landing to plaza/street */
      if(hit1004(r.x+1300,p.y-90,r.x+2800,p.y+90)){
        stoneLane1020(g,r.x+1370,p.x-430,p.y,34,42);
        stoneLane1020(g,p.x+430,r.x+2726,p.y,42,34);
      }
      for(const sx1027 of[-238,238]){
        if(hit1004(ax+sx1027-60,r.y+CANAL_Y-620,
           ax+sx1027+60,r.y+CANAL_Y+780)){
          stonePath1017(g,ax+sx1027,r.y+CANAL_Y-140,
            p.y+170,40,46);
          stonePath1017(g,ax+sx1027,r.y+CANAL_Y+140,
            r.y+CENTERS[3]+400,40,46);
        }
      }
      /* entrance paths: measured door -> ring -> street */
      for(let q=1;q<=5;q++){
        const sy=r.y+CENTERS[q-1]+330;
        const a=hall996(d,q);
        if(hit1004(a.ring.x-55,a.baseY,a.ring.x+55,sy+55))
          stone996(g,a.ring.x-55,a.baseY,a.ring.x+55,sy+55);
        if(typeof canonicalPlots959==='function')
          for(const pp of canonicalPlots959(d)){
            const pos=plotPos996(d,pp);
            if(Math.abs(pos.y-(r.y+CENTERS[q-1]))>1)continue;
            if(!hit1004(pos.x-460,pos.y-40,pos.x+460,sy+55))
              continue;
            const st999=plotState996(d,pp);
            const ex999=st999.type>0?pos.x+st999.place+
              (geom996(st999.type).entrance-.5)*
              geom996(st999.type).w:pos.x;
            stone996(g,ex999-55,pos.y+30,ex999+55,pos.y+275);
            stone996(g,Math.min(ex999,pos.x)-55,pos.y+220,
              Math.max(ex999,pos.x)+55,pos.y+280);
            stone996(g,pos.x-55,pos.y+250,pos.x+55,sy+55);
            /* v999 door -> gate -> street, one aligned road;
               the old centre path missed offset measured doors */
          }
      }
      /* v1001 every empty plot reads as surveyed buildable land:
         mown yard inside the fence, gate path, corner soil marks;
         occupied plots keep only the door path above */
      if(typeof canonicalPlots959==='function')
        for(const pp of canonicalPlots959(d)){
          const pos=plotPos996(d,pp);
          if(!hit1004(pos.x-420,pos.y-370,pos.x+420,pos.y+310))
            continue;
          /* v1002 district yard beds inside every fence, occupied
             or empty: soil beds along both side fences, house
             footprint/entrance/gate/gaps stay completely clear */
          for(const sx of[-318,318]){
            /* v1020 q4 garden-side bed hugs the fence so the
               bridge lane beside the house stays clear */
            const laneBed1020=Math.abs(pos.y-(r.y+CENTERS[3]))<1&&
              ((pos.x-r.x<DW/2&&sx>0)||(pos.x-r.x>DW/2&&sx<0));
            const bedX1020=pos.x+(laneBed1020?
              Math.sign(sx)*352:sx);
            const bedRx1020=laneBed1020?42:56;
            const q4Bed1020=Math.abs(pos.y-(r.y+CENTERS[3]))<1;
            const bedCy1020=pos.y+(q4Bed1020?-20:-63);
            const bedRy1020=q4Bed1020?170:196;
            g.save();bedPath1020(g,bedX1020,bedCy1020,
              bedRx1020,bedRy1020);g.clip();
            g.fillStyle='rgba(110,88,52,.22)'; /* v1039 yard bed not a black pit */
            g.fillRect(bedX1020-bedRx1020,bedCy1020-bedRy1020,
              bedRx1020*2,bedRy1020*2);
            g.globalAlpha=.40;
            fillTex996(g,texture996('ironGround'),
              bedX1020-bedRx1020-4,bedCy1020-bedRy1020-4,
              bedX1020+bedRx1020+4,bedCy1020+bedRy1020+4);
            g.globalAlpha=1;g.restore();
            g.save();g.strokeStyle='rgba(110,88,52,.30)';
            g.lineWidth=3;
            bedPath1020(g,bedX1020,bedCy1020,bedRx1020,bedRy1020);
            g.stroke();g.restore();
          }
          if(plotState996(d,pp).type>0)continue;
          const q3Yard1020=Math.abs(pos.y-(r.y+CENTERS[2]))<1;
          const q4Yard1020=Math.abs(pos.y-(r.y+CENTERS[3]))<1;
          const yardTop1020=pos.y+(q4Yard1020?-220:-338);
          const yardBot1020=pos.y+(q3Yard1020?150:238);
          g.save();g.beginPath();
          /* v1124 yard tone was a straight-edged hexagon slab:
             wavy world-deterministic rim, softer alpha, so the
             mown yard melts into meadow with no straight seam */
          for(let yi1124=0;yi1124<=24;yi1124++){
            const aa1124=yi1124/24*Math.PI*2;
            const rr1124=1+.05*Math.sin(aa1124*3+pos.x*.01)+
              .04*Math.sin(aa1124*5+pos.y*.013);
            const qx1124=pos.x+Math.cos(aa1124)*382*rr1124;
            const qy1124=(yardTop1020+yardBot1020)/2+
              Math.sin(aa1124)*(yardBot1020-yardTop1020)/2*rr1124;
            yi1124?g.lineTo(qx1124,qy1124):
              g.moveTo(qx1124,qy1124);}
          g.closePath();g.clip();
          g.globalAlpha=.11; /* v1039/v1124 empty plot never a slab */
          fillTex996(g,texture996('grainGrass'),
            pos.x-400,pos.y-360,pos.x+400,pos.y+250);
          g.globalAlpha=1;g.restore();
          /* v1021 empty plot is surveyed building land, never
             plain grass: packed-earth pad where the house will
             stand, irregular stone edging, district tint */
          g.save();g.beginPath();
          const pad1021=[[-196,-118],[-120,-158],[40,-166],
            [188,-128],[214,-20],[176,92],[40,118],
            [-150,104],[-212,10]];
          pad1021.forEach((pt,i)=>{
            const qx=pos.x+pt[0],qy=pos.y+36+pt[1];
            i?g.lineTo(qx,qy):g.moveTo(qx,qy)});
          g.closePath();g.clip();
          g.fillStyle='rgba(150,116,72,.30)'; /* v1039 pad is soil tint, never flat cream rectangle */
          g.fillRect(pos.x-220,pos.y-140,440,280);
          g.globalAlpha=.34;
          fillTex996(g,texture996('ironGround'),
            pos.x-220,pos.y-140,pos.x+220,pos.y+140);
          g.globalAlpha=1;g.restore();
          g.save();g.strokeStyle='rgba(96,72,40,.65)';
          g.lineWidth=6;g.lineJoin='round';g.beginPath();
          pad1021.forEach((pt,i)=>{
            const qx=pos.x+pt[0],qy=pos.y+36+pt[1];
            i?g.lineTo(qx,qy):g.moveTo(qx,qy)});
          g.closePath();g.stroke();
          g.fillStyle='rgba(167,157,140,.9)';
          for(const pt of pad1021){
            const qx=pos.x+pt[0],qy=pos.y+36+pt[1];
            g.beginPath();g.moveTo(qx-11,qy+4);
            g.lineTo(qx-4,qy-7);g.lineTo(qx+9,qy-5);
            g.lineTo(qx+12,qy+5);g.lineTo(qx,qy+9);
            g.closePath();g.fill();}
          g.restore();
          stone996(g,pos.x-58,pos.y+118,pos.x+58,pos.y+292);
          /* v1002 dashed survey rectangle deleted: surveyed land
             reads from mown yard, soil beds, flags and gate sign */
        }
      /* v1013 garden soil beds baked under the real props:
         flat grass garden deleted, beds + centre path read
         as a tended district garden at zero frame cost */
      for(let q=1;q<=5;q++){
        const cy=r.y+CENTERS[q-1];
        for(const gx of[r.x+1370,r.x+2726]){
          if(!hit1004(gx-330,cy-220,gx+330,cy+220))continue;
          for(const sx of[-190,190]){
            g.save();bedPath1020(g,gx+sx,cy,150,205);g.clip();
            g.fillStyle='rgba(110,88,52,.10)'; /* v1039 garden bed not a dark pit */
            g.fillRect(gx+sx-150,cy-205,300,410);
            g.globalAlpha=.20;
            fillTex996(g,texture996('ironGround'),
              gx+sx-155,cy-210,gx+sx+155,cy+210);
            g.globalAlpha=1;g.restore();
            g.save();g.strokeStyle='rgba(110,88,52,.26)';
            g.lineWidth=3;bedPath1020(g,gx+sx,cy,150,205);
            g.stroke();g.restore();
          }
        }
      }
      /* canal + raised bridge decks, both banks joined */
      if(WATER_DISTRICTS.has(d)&&
         hit1004(r.x,r.y+CANAL_Y-130,r.x+r.w,r.y+CANAL_Y+130)){
        const cy=r.y+CANAL_Y;
        /* v997 wavy canal edge, same wave as collision: stone bank
           then water, no straight canal slab edge */
        const band997=(extra,tex)=>{
          g.save();g.beginPath();
          const bx0=r.x,bx1=r.x+r.w; /* v1180 full band, tile clips, no border cut */
          for(let px=bx0;px<=bx1;px+=64){
            const py=cy-canalHalf997(px,d)-extra-
            (extra?5*Math.sin(px*.017+d):0); /* v1027 bank width breathes */
            px===bx0?g.moveTo(px,py):g.lineTo(px,py);
          }
          for(let px=bx1;px>=bx0;px-=64)
            g.lineTo(px,cy+canalHalf997(px,d)+extra+
            (extra?5*Math.sin(px*.015+d*2):0));
          g.closePath();g.clip();
          /* v1018 real colour first: water/stone visible even
             before its texture decodes, never grass under deck */
          if(tex==='water'){
            const wg=g.createLinearGradient&&
              g.createLinearGradient(0,cy-70,0,cy+70);
            if(wg&&wg.addColorStop){
              wg.addColorStop(0,'#17649f');
              wg.addColorStop(.5,'#2f9fe0');
              wg.addColorStop(1,'#155a92');
              g.fillStyle=wg;
            }else g.fillStyle='#1f7fc0';
          }else g.fillStyle='#8d8577';
          g.fillRect(bx0,cy-110,bx1-bx0,220);
          /* v1020 water texture is green algae: opaque over the
             blue band it read as grass beside the bridge */
          g.globalAlpha=tex==='water'?.16:.86; /* v1021 blue water between bridges, never grass */
          fillTex996(g,texture996(tex),
            bx0,cy-110,bx1,cy+110);
          g.globalAlpha=1;g.restore();
        };
        band997(20,'stone');
        band997(0,'water');
        /* v1017 living banks baked in the chunk: reeds,
           pebbles and water light along the wavy edge, always
           clear of bridge decks/approaches, zero frame cost */
        for(let px=Math.max(r.x,Math.floor(vx0/128)*128);
            px<Math.min(r.x+r.w,vx1);px+=128){
          const lx=px-r.x;
          if(BRIDGES1011.some(bx=>Math.abs(lx-bx)<150)){
            g.save();g.fillStyle='rgba(220,245,255,.34)';
            g.beginPath();
            g.moveTo(px-42,cy-8);g.lineTo(px+38,cy-14);
            g.lineTo(px+48,cy-4);g.lineTo(px-30,cy+2);
            g.closePath();g.fill();
            g.fillStyle='rgba(220,245,255,.24)';
            g.beginPath();
            g.moveTo(px-28,cy+24);g.lineTo(px+44,cy+18);
            g.lineTo(px+52,cy+27);g.lineTo(px-18,cy+33);
            g.closePath();g.fill();g.restore();
            continue;
          }
          let h=(Math.imul(px,2654435761)^
            Math.imul(d,40503))>>>0;
          for(const side of[-1,1]){
            const by=cy+side*(canalHalf997(px,d)+14);
            g.save();g.strokeStyle=side<0?'#4d7a35':'#5d8a3c';
            g.lineWidth=3;g.lineCap='round';
            for(let i=0;i<5;i++){
              const rx2=px+((h>>(i*4))%72)-36;
              const tip1027=by-side*(24+((h>>(i+3))%12));
              g.beginPath();g.moveTo(rx2,by);
              g.quadraticCurveTo(rx2+((h>>i)%9)-4,
                by-side*16,rx2+((h>>(i+8))%13)-6,
                tip1027);g.stroke();
              /* v1027 reed head + leaf: living bank, not sticks */
              g.fillStyle='#6e4c28';
              g.fillRect(rx2+((h>>(i+8))%13)-8,tip1027-7,5,13);
              g.strokeStyle='#6da34a';g.lineWidth=2.4;
              g.beginPath();g.moveTo(rx2,by-side*4);
              g.quadraticCurveTo(rx2+14,by-side*18,
                rx2+22,by-side*10);g.stroke();
              g.strokeStyle=side<0?'#4d7a35':'#5d8a3c';
              g.lineWidth=3;}
            g.fillStyle='rgba(167,157,140,.85)';
            for(let i=0;i<3;i++){
              g.beginPath();
              g.ellipse(px+((h>>(i*5+2))%88)-44,
                by+side*(4+i*3),7-i,3.6,0,0,7);g.fill();}
            g.restore();}
          g.save();g.fillStyle='rgba(210,240,255,.18)';
          const fx1027=px+((h>>6)%60)-30,
            fy1027=cy+((h>>11)%44)-22;
          g.beginPath(); /* v1027 flow streak, never an oval */
          g.moveTo(fx1027-36,fy1027);g.lineTo(fx1027+18,fy1027-3);
          g.lineTo(fx1027+38,fy1027+1);g.lineTo(fx1027-14,fy1027+4);
          g.closePath();g.fill();
          g.restore();
        }
        for(const bx of BRIDGES1011){
          const bg=bridgeGeom1011(bx),half=bg.half;
          const garden1011=bx===1370||bx===2726;
          const reach1011=garden1011?765:bg.len/2+40;
          if(!hit1004(r.x+bx-half,cy-reach1011,
             r.x+bx+half,cy+reach1011))continue;
          /* stone approaches join both quarter streets; garden
             bridges get a real path through the garden centre */
          const apHalf1017=bg.rail-8;
          /* approach meets the abutment on the bank; it never
             covers the water under/beside the deck */
          stonePath1017(g,r.x+bx,cy-bg.len/2+18,cy-reach1011,
            apHalf1017,garden1011?52:76);
          stonePath1017(g,r.x+bx,cy+bg.len/2-18,cy+reach1011,
            apHalf1017,garden1011?52:76);
        }
      }
      /* v1020 public canal promenades outside the recessed
         q3/q4 fences join each plot bridge to the garden
         bridge and both streets -- never through a yard */
      for(const bx of[650,3446]){
        const route1020=bridgeRoute1020(d,bx);
        const gardenX1020=route1020[0].x;
        if(!hit1004(Math.min(r.x+bx,gardenX1020)-70,
          r.y+CANAL_Y-170,Math.max(r.x+bx,gardenX1020)+70,
          r.y+CANAL_Y+170))continue;
        stoneLane1020(g,r.x+bx,gardenX1020,
          route1020[2].y,42,42); /* v1027 turn reads, fence never closes it */
        stoneLane1020(g,r.x+bx,gardenX1020,
          route1020[3].y,42,42);
      }
      if(d===8&&hit1004(r.x+1200,r.y+CANAL_Y+380,
          r.x+2900,r.y+CANAL_Y+800)){
        /* district 8 tower/workshop flank the q4 hall on the
           garden paths: stone detours join promenade to street
           around both civic bodies, never through them */
        for(const gx1020 of[1370,2726]){
          const dx1020=gx1020+(gx1020<DW/2?388:-388);
          stoneLane1020(g,r.x+gx1020,r.x+dx1020,
            r.y+CANAL_Y+430,32,32);
          stonePath1017(g,r.x+dx1020,r.y+CANAL_Y+430,
            r.y+CANAL_Y+765,32,32);
        }
      }
      /* v1021 baked soft ground cover for this district */
      if(fenceReady996()){
        const soft1021=[];
        soft1021.push(...entranceProps996(d),
          ...plazaProps996(d));
        for(let q=1;q<=5;q++)soft1021.push(...props996(d,q));
        if(typeof canonicalPlots959==='function')
          for(const pp of canonicalPlots959(d)){
            const pos=plotPos996(d,pp);
            soft1021.push(...yardProps1002(d,pp,pos,
              plotState996(d,pp).type>0));
          }
        for(const pr of soft1021){
          if(pr.r>0)continue;
          if(pr.x<vx0-120||pr.x>vx1+120||
             pr.y<vy0-40||pr.y>vy1+140)continue;
          bakeSoftProp1021(g,pr);
        }
      }
    }
    /* central plaza where the two district rows meet */
    if(hit1004(W/2-640,H/2-450,W/2+640,H/2+450))
      stonePlaza1008(g,W/2,H/2,640,450,vx0,vy0,vx1,vy1);
    if(hit1004(W/2-85,H/2-450,W/2+85,H-240))
      stone996(g,W/2-85,Math.max(H/2-450,vy0-60),W/2+85,
        Math.min(H-240,vy1+60));
  }
  let occSigCache1001={at:0,key:'',sig:''};
  function occSig999(){
    const arr=typeof outsidePlots!=='undefined'?outsidePlots:[];
    const key=arr.length+'|'+(typeof S!=='undefined'&&S.plot?
      S.plot.district+'_'+S.plot.plot+'_'+(S.plot.type||0):'')+'|'+
      (typeof S!=='undefined'&&S.houseBuild?
      (S.houseBuild.type||0)+'_'+(S.houseBuild.place||0)+'_'+
      (S.houseBuild.stage||0)+'_'+(S.houseBuild.complete?1:0):'');
    /* v1041 own claim replaces a row at the same length: the old
       length-only key kept the stale occupancy signature, so
       fence/minimap/static pieces lagged the purchase */
    const now=Date.now();
    if(occSigCache1001.key===key&&now-occSigCache1001.at<700)
      return occSigCache1001.sig;
    const sig=key+':'+arr.map(v=>v.district+'_'+v.plot+
      '_'+(v.house_type||0)).join(',');
    occSigCache1001={at:now,key,sig};return sig;
  }
  const chunkCache996=new Map();
  function groundScale1008(){
    return 1; /* v1173 live walking FPS14-34 + rectangular light cuts: perfScale dipping under .38 rebuilt every visible chunk half-size beside full neighbours (light rectangular patch), recovering rebuilt them again -- thrash. Ground is always full-size; FPS is saved by tile/prefetch pacing below, never by mixed-scale ground */
  }
  let chunkSuffixCache1034={at:0,sig:'',tex:'',occ:''};
  function chunkSuffix1021(){
    /* v1173 live rectangular cuts + walking hitch after the
       disposable purchase: texSig/occSig/fenceReady inside
       the chunk key meant one texture arriving, one plot
       bought or the env atlas landing invalidated EVERY
       cached chunk at once -- mixed stale/exact neighbours
       (rectangular tone cuts) plus a rebuild storm while
       walking. Key is now stable; changes evict only what
       they actually change: textures clear the cache once
       (visible batch rebuilds complete same frame), a plot
       change evicts only chunks overlapping that plot. */
    const now1034=Date.now();
    if(now1034-chunkSuffixCache1034.at<250)
      return chunkSuffixCache1034.sig;
    const tex1173=texSig996(),occ1173=occSig999();
    if(chunkSuffixCache1034.tex&&
       chunkSuffixCache1034.tex!==tex1173)
      chunkCache996.clear();
    else if(chunkSuffixCache1034.occ&&
       chunkSuffixCache1034.occ!==occ1173){
      const plots1173=[];
      try{for(const v of(typeof outsidePlots!=='undefined'?
          outsidePlots:[]))plots1173.push([v.district,v.plot]);
        if(typeof S!=='undefined'&&S.plot)
          plots1173.push([S.plot.district,S.plot.plot]);
      }catch(e){}
      for(const [d1173,p1173] of plots1173){
        const pos1173=plotPos996(d1173,p1173);
        for(const k1173 of[...chunkCache996.keys()]){
          const [cx1173,cy1173]=k1173.split('|')[0]
            .split(',').map(Number);
          if(cx1173<pos1173.x+520&&cx1173+1024>pos1173.x-520&&
             cy1173<pos1173.y+380&&cy1173+1024>pos1173.y-560)
            chunkCache996.delete(k1173);
        }
      }
    }
    chunkSuffixCache1034={at:now1034,sig:'|v1173|',
      tex:tex1173,occ:occ1173};
    return '|v1173|';
  }
  function groundChunk996(cx,cy,forceScale1020){
    const scale1008=forceScale1020||groundScale1008();
    const key=cx+','+cy+'|'+scale1008+chunkSuffix1021();
    let c=chunkCache996.get(key);
    if(c){chunkCache996.delete(key);
      chunkCache996.set(key,c);return c}
    c=document.createElement('canvas');
    c.width=c.height=Math.round(1024*scale1008);
    const g=c.getContext('2d');
    g.scale(scale1008,scale1008);
    g.translate(-cx,-cy);
    g.beginPath();g.rect(cx,cy,1024,1024);g.clip();
    renderGround996(g,cx,cy,cx+1024,cy+1024);
    chunkCache996.set(key,c);
    /* v1119 cache was 12 chunks flat: prefetch area alone is
       ~12 chunks and stale-suffix variants evicted visible
       ground while walking, rebuilding pattern fills. Budget
       by pixels instead (same ~14M px ceiling as 12 full
       chunks): half-size struggling chunks keep ~28 entries,
       full-size clarity keeps the old memory bound. */
    let px1119=0;
    for(const v1119 of chunkCache996.values())
      px1119+=v1119.width*v1119.height;
    while(chunkCache996.size>1&&(chunkCache996.size>36||
        px1119>26000000)){
      const k1119=chunkCache996.keys().next().value;
      if(k1119===key)break;
      const v1119=chunkCache996.get(k1119);
      px1119-=v1119.width*v1119.height;
      chunkCache996.delete(k1119);
    }
    return c;
  }
  function groundChunkDraw1010(cx,cy){
    /* v1125 live v1124 large rectangular grass patches with
       right-angle seams + translucent strips remained. Audit:
       v996 is the outermost drawOutside (old layers never
       paint), but a visible chunk first built HALF-size and
       blitted smoothing-OFF while its exact build waited for
       an idle slice that busy walking frames may never leave;
       stale-suffix chunks likewise blitted indefinitely. A
       half/stale chunk beside full neighbours is exactly a
       1024px rectangular tone patch with a straight border.
       Now the one in-frame build budget builds the EXACT
       scale/suffix chunk; half/stale blits only while that
       budget is spent this frame, and queue exact meanwhile. */
    const scale=groundScale1008();
    const suffix=chunkSuffix1021();
    const exactKey1150=cx+','+cy+'|'+scale+suffix;
    const exact=chunkCache996.get(exactKey1150);
    if(exact){/* v1150 visible chunk never touched LRU, so walking evicted on-screen ground and it rebuilt/pop-in; touch every visible hit */chunkCache996.delete(exactKey1150);chunkCache996.set(exactKey1150,exact);return{c:exact,scale};}
    if(chunkBudget1114>0){chunkBudget1114--;
      return{c:groundChunk996(cx,cy,scale),scale};}
    /* v1126 a stale/other-scale chunk beside exact neighbours is
       the rectangular tone patch; idle queue may starve while
       walking, so stale blits expire and exact builds in frame */
    const staleKey1126=cx+','+cy+'|'+scale+suffix;
    groundChunkDraw1010._stale1126=
      groundChunkDraw1010._stale1126||{};
    const staleN1126=(groundChunkDraw1010._stale1126[staleKey1126]||0)+1;
    groundChunkDraw1010._stale1126[staleKey1126]=staleN1126;
    if(staleN1126>20){delete groundChunkDraw1010._stale1126[staleKey1126];
      return{c:groundChunk996(cx,cy,scale),scale};}
    queueChunk1114(cx,cy,true);
    for(const other of[1,.5]){
      if(other===scale)continue;
      const c=chunkCache996.get(cx+','+cy+'|'+other+suffix);
      if(c)return{c,scale:other};
    }
    for(const [k,c] of chunkCache996){
      if(k.startsWith(cx+','+cy+'|'))
        return{c,scale:parseFloat(k.split('|')[1])||1};
    }
    return null;
  }
  let chunkBudget1114=1;
  const chunkQueued1114=new Set();
  const chunkQueue1119=[];
  let chunkRunner1119=false;
  function queueChunk1114(cx,cy,exact1121){
    /* v1120 chunk build counted ~3,800 fills + ~1,800 strokes:
       the v1119 300ms deadline forced that synchronous build
       into busy frames while walking/entry, saturating the
       main thread. Idle-only now: build only with a real idle
       slice (timeRemaining>=10), calm requeue otherwise, never
       on deadline timeout. Visible missing ground still builds
       at most one chunk per draw frame via chunkBudget1114, so
       no hole waits on this queue. */
    const key=cx+','+cy+(exact1121?'|exact':'');
    if(chunkQueued1114.has(key))return;
    chunkQueued1114.add(key);
    chunkQueue1119.push([cx,cy,key,exact1121?1:.5]);
    if(chunkRunner1119)return;
    chunkRunner1119=true;
    const step1120=()=>{ /* v1127 idle-only queue starved while walking/entry (frames rarely leave 10ms idle), so neighbours arrived piece by piece. One chunk per macrotask between frames: fast background completion, never inside a draw frame */
      const m1120=chunkQueue1119.shift();
      if(m1120){
        chunkQueued1114.delete(m1120[2]);
        try{groundChunk996(m1120[0],m1120[1],m1120[3]||.5)}catch(e){} /* v1121 exact upgrade builds full-size in idle */
      }
      if(chunkQueue1119.length)setTimeout(step1120,40); /* v1173 paced chunk queue */
      else chunkRunner1119=false;
    };
    if(typeof setTimeout==='function')setTimeout(step1120,0);
    else chunkRunner1119=false;
  }
  let prefetch997=false;
  function prefetchChunks997(ex0,ey0,ex1,ey1){
    /* v997 build one neighbour chunk in idle time, never inside
       the draw frame (chunk build was an FPS cliff).
       v1120: prefetch area is 12-16 chunks; at full-size ground
       the 14M px cache holds ~13, so uncapped prefetch evicted
       a neighbour and rebuilt it forever in idle time. Prefetch
       nearest-first and only within pixel-budget headroom, and
       build only in a real idle slice, never on timeout. v1121 threshold 10ms starved while walking at ~50fps (20ms frames rarely leave 10ms idle), so neighbours were missing on arrival and the visible half-size build landed on the walk frame (live dip to 15); 5ms idle still never builds on timeout/busy frame. */
    if(prefetch997||typeof document==='undefined')return;
    const cx0=Math.floor(ex0/1024)*1024-1024; /* v1173 two-ring prefetch built ~25-36 chunks per crossing against a 24-chunk cache: constant evict/rebuild while walking (FPS14-34). One ring, paced below */
    const cy0=Math.floor(ey0/1024)*1024-1024;
    const cx1=Math.floor((ex1-1)/1024)*1024+1024;
    const cy1=Math.floor((ey1-1)/1024)*1024+1024;
    const scale1120=groundScale1008();
    const suffix1120=chunkSuffix1021();
    let missing=[];
    for(let cx=cx0;cx<=cx1;cx+=1024)
      for(let cy=cy0;cy<=cy1;cy+=1024){
        if(cx<0||cy<0||cx>=W||cy>=H)continue;
        if(!chunkCache996.has(cx+','+cy+'|'+scale1120+suffix1120))
          missing.push([cx,cy]);
      }
    if(!missing.length)return;
    let used1120=0;
    for(const v1120 of chunkCache996.values())
      used1120+=v1120.width*v1120.height;
    const chunkPx1120=Math.round(1024*scale1120)**2;
    for(const [k1121,v1121] of chunkCache996){ /* v1121 stale-suffix variants held the 14M budget hostage: room was 0, prefetch never ran, visible ground rebuilt on walk frames. Evict stale first, current ground untouched */
      if(used1120+chunkPx1120<=26000000)break;
      if(!k1121.endsWith(suffix1120)){used1120-=v1121.width*v1121.height;chunkCache996.delete(k1121)}
    }
    const room1120=Math.floor((26000000-used1120)/chunkPx1120); /* v1150 14M held ~13 full chunks but visible+ring is ~25, prefetch evicted visible; 26M holds ring */
    if(room1120<=0)return;
    const mx1120=(ex0+ex1)/2,my1120=(ey0+ey1)/2;
    missing.sort((a1120,b1120)=>
      ((a1120[0]+512-mx1120)**2+(a1120[1]+512-my1120)**2)-
      ((b1120[0]+512-mx1120)**2+(b1120[1]+512-my1120)**2));
    missing=missing.slice(0,room1120);
    prefetch997=true;
    const run=()=>{ /* v1127 neighbour ring builds one chunk per macrotask immediately, nearest first, so walking never waits for ground; idle-only prefetch starved and Eron saw piece-by-piece loading */
      const m=missing.shift();
      try{groundChunk996(m[0],m[1])}catch(e){}
      if(missing.length)setTimeout(run,40); /* v1173 paced: one chunk build never queues back-to-back into walk frames */
      else prefetch997=false;
    };
    setTimeout(run,0);
  }
  function drawGround996(vx0,vy0,vx1,vy1){
    let ex0=Math.max(0,vx0),ey0=Math.max(0,vy0);
    let ex1=Math.min(W,vx1),ey1=Math.min(H,vy1);
    if(typeof viewBox!=='undefined'&&viewBox){
      ex0=Math.max(ex0,viewBox.x0);ey0=Math.max(ey0,viewBox.y0);
      ex1=Math.min(ex1,viewBox.x1);ey1=Math.min(ey1,viewBox.y1);
    }
    if(ex1<=ex0||ey1<=ey0)return;
    if(typeof document==='undefined'||!document.createElement){
      renderGround996(x,ex0,ey0,ex1,ey1);return;
    }
    /* v997 smoothing + 2px overlap: the old smoothing-off exact
       chunk blits left visible seams between ground chunks */
    chunkBudget1114=99; /* v1127 Eron: outside loads piece by piece. Visible view is at most 3x3=9 chunks; one build/frame at entry FPS made the scene assemble over seconds. Build ALL visible exact chunks in one batch before first paint -- one longer entry frame, complete scene, no pop-in */
    x.save();x.imageSmoothingEnabled=true; /* v1125 smoothing-off chunk blits printed pixelated rectangular patches at non-integer zoom; medium/high like pieces */
    x.imageSmoothingQuality=(typeof perfScale!=='undefined'&&perfScale<.62)?'medium':'high';
    /* v999 exact 1:1 chunk blit: v997 +2px overlap stretched
       every chunk and printed a seam at each border */
    for(let cx=Math.floor(ex0/1024)*1024;cx<ex1;cx+=1024)
      for(let cy=Math.floor(ey0/1024)*1024;cy<ey1;cy+=1024){
        const ix0=Math.max(cx,ex0),iy0=Math.max(cy,ey0);
        const ix1=Math.min(cx+1024,ex1),iy1=Math.min(cy+1024,ey1);
        if(ix1<=ix0||iy1<=iy0)continue;
        const chunk1010=groundChunkDraw1010(cx,cy);
        if(!chunk1010){ /* v1143 missing chunk paints the exact
          old ground direct (detail+cobble+canal), never a
          flat green rectangle over the river/street */
          x.save();x.beginPath();x.rect(ix0,iy0,ix1-ix0,iy1-iy0);
          x.clip();try{renderGround996(x,ix0,iy0,ix1,iy1)}catch(e){}
          x.restore();continue;
        }
        const gs1008=chunk1010.scale;
        /* v1123 translucent strip at chunk borders: exact 1:1
           blits at non-integer zoom/perfScale leave a sampling
           seam every 1024 world px; 1px dest overlap stretches
           the edge pixel under the next chunk, seam covered */
        /* v1124 live v1123 translucent vertical strips: the
           v1123 1px dest overlap STRETCHED the edge pixel into
           a strip at non-integer zoom. Overlap now expands
           source and dest by the same half pixel, so identical
           pixels double-draw and nothing stretches. */
        /* v1126 live v1125 translucent vertical strips on chunk
           borders remained: the v1124 half-pixel overlap put the
           source rect OUTSIDE the chunk canvas at every border,
           and drawImage clips an out-of-source rect by shrinking
           the dest rect too -- a half-pixel uncovered strip along
           every border. Exact blit only; neighbours share the
           identical world-space ground at the border. */
        x.drawImage(chunk1010.c,
          (ix0-cx)*gs1008,(iy0-cy)*gs1008,
          (ix1-ix0)*gs1008,(iy1-iy0)*gs1008,
          ix0,iy0,ix1-ix0,iy1-iy0);
      }
    x.restore();
    const pfKey999=Math.floor(ex0/1024)+','+
      Math.floor(ey0/1024)+'|'+groundScale1008()+chunkSuffix1021();
    const pfNow1121=Date.now();
    if(pfKey999!==drawGround996._pf999||
        pfNow1121-(drawGround996._pfT1121||0)>2500){ /* v1121 prefetch that found no room/idle was never retried until the next chunk boundary; calm 2.5s retry, prefetch997 guard prevents overlap */
      drawGround996._pf999=pfKey999;
      drawGround996._pfT1121=pfNow1121;
      prefetchChunks997(ex0,ey0,ex1,ey1);
    }
  }

  /* ---- drawn bodies ---- */
  function ring996(rx,ry,rad){
    /* v1018 irregular stone ring, never an oval pasted on */
    const pts=[[-1,0],[-.7,-.24],[-.3,-.34],[.18,-.32],
      [.68,-.22],[1,.02],[.72,.24],[.28,.34],[-.24,.32],
      [-.72,.2]];
    const path=()=>{x.beginPath();
      pts.forEach((pt,i)=>{const px=rx+pt[0]*rad,
        py=ry+pt[1]*rad;i?x.lineTo(px,py):x.moveTo(px,py)});
      x.closePath();};
    x.save();x.lineJoin='round';
    x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=6;
    path();x.stroke();
    x.strokeStyle='#ffd75e';x.lineWidth=3.4;
    path();x.stroke();x.restore();
  }
  /* v1106 live v1105: a gold ring sat detached on the road
     separate from the hero (also NE of him after reload), and
     the click destination read as a second floating oval
     while walking. Root: every entrance ring drew from 190px
     away -- hero still three ring-radii off, ring alone on
     the road with nothing in it. A threshold ring now draws
     only once the hero's feet are essentially at that real
     entrance (inside rad+58), under/around him at the door
     or gate; interact button range is unchanged. The
     destination marker is a small ring with a centre dot,
     unmistakably a target, never a bare oval. */
  /* v1107 live v1106 first entry (district8 q5): a wide gold
     ring still sat NE of the hero on the road near the
     lantern/stone and the name plate above his head read
     displaced NE beside it, body SW of both, through short
     joystick north/south; aligned after click-to-move SW and
     after reload. Audit: no code path splits body/ring/name
     -- hero entity draws foot ring + body at hero.x/hero.y in
     one rideBridge1026 lift, drawHero queues the plate at
     hero.x/hero.y-100, flushLabels converts with the same
     per-frame cached camera() the body transform used. The
     provable remainder is ring geometry: v1106 still drew a
     threshold ring whose CENTRE was rad+58 from the feet
     (112px, return gate rad62 = 120px at W/2,H-353, right by
     the q5 lantern/stone props), so a separate wide ring NE
     of the body was by design, and the plate over the head
     clustered with it. A threshold ring now draws only once
     the feet are inside it (centre within rad+14), so the
     gold ring always overlaps the foot ring/body at the door
     and can never sit alone NE on the road; interact ranges
     unchanged. */
  /* v1108 live v1107: moving south, two wide gold rings sat
     N and S on the road with the feet inside neither. Root:
     ring996 is a flat ellipse (vertical radius only .34*rad,
     ~18px at rad54) but the v1107 gate was a CIRCLE of
     rad+14, so a centre 60px north/south of the feet passed
     while the drawn ring lay wholly beside the body. The
     gate is now the ring's own ellipse, widened only by the
     foot ring's reach (+6 x, +12 y): the gold ring draws
     only when the feet are truly inside it and it always
     overlaps the foot ring/body, never alone on the road.
     Interact ranges unchanged. */
  /* v1109 live v1108: at the starting crossroads a wide gold
     ring still sat south of the feet (quarter act active).
     Root: the v1108 ellipse was widened by +6 x / +12 y, so
     feet up to ~30px north of centre passed while the drawn
     ring (vertical radius ~18px) lay wholly south of them.
     The gate is now the drawn ellipse itself, unwidened:
     the ring draws only with the feet inside it, always
     overlapping the foot ring/body. Interact ranges unchanged. */
  function thresholdRing1109(px,py,rad){
    const r1109=rad||54;
    const dx1109=(hero.x-px)/r1109;
    const dy1109=(hero.y-py)/(r1109*.34);
    if(dx1109*dx1109+dy1109*dy1109<=1)
      ring996(px,py,r1109);
  }
  function destRing1109(px,py){
    ring996(px,py,22);
    x.save();x.fillStyle='#ffd75e';x.beginPath();
    x.arc(px,py,4.5,0,7);x.fill();
    x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=2;x.stroke();
    x.restore();
  }
  function shadow996(g,cx,base,w){
    /* v1001 strong directional contact shadow from the real
       diamond base: the building visibly sits in the ground */
    /* v1021 stronger, tighter directional shadow: the old
       wide faint trapezoid read as a separate slab on grass */
    g.save();g.fillStyle='rgba(12,18,7,.50)';
    g.beginPath();
    g.moveTo(cx-w*.44,base-14);g.lineTo(cx+w*.40,base-16);
    g.lineTo(cx+w*.56,base+30);g.lineTo(cx+w*.28,base+54);
    g.lineTo(cx-w*.32,base+38);g.lineTo(cx-w*.50,base+10);
    g.closePath();g.fill();
    g.fillStyle='rgba(12,18,7,.32)';
    g.beginPath();
    g.moveTo(cx-w*.40,base+2);g.lineTo(cx+w*.36,base-2);
    g.lineTo(cx+w*.49,base+26);g.lineTo(cx+w*.22,base+44);
    g.lineTo(cx-w*.26,base+33);g.lineTo(cx-w*.44,base+14);
    g.closePath();g.fill();
    g.strokeStyle='rgba(12,18,7,.55)';g.lineWidth=7;
    g.lineCap='round';g.beginPath();
    g.moveTo(cx-w*.42,base+4);g.lineTo(cx+w*.40,base+2);
    g.stroke();g.restore();
  }
  const groundJoinCache1003=new Map();
  function groundJoin998(cx,base,w,ex,stage){
    /* v1003 exact city ground join cached once per body width +
       measured entrance + stone readiness: one blit per building
       instead of shadow/soil/pattern-clip/contact paths every
       frame (FPS), with identical seated foundation/threshold.
       v1006 the join is stage-true: foundation/frame never show
       the finished threshold or wall contact line early. */
    const st=Math.max(1,Math.min(5,stage||5));
    const stone=texture996('stone');
    const key=Math.round(w)+'|'+Math.round(ex-cx)+'|'+
      (stone?1:0)+'|s'+st;
    let c=groundJoinCache1003.get(key);
    if(!c){
      if(typeof document==='undefined'||!document.createElement)
        return;
      c=document.createElement('canvas');
      c.width=Math.ceil(w*1.22+36);c.height=116; /* v1122 room for the lower foundation course + drainage */
      const g=c.getContext('2d');
      const ox=c.width/2,oy=34; /* v1028 tight join, FPS */
      const lex=ox+(ex-cx);
      shadow996(g,ox,oy,w);
      /* v1122 real understructure: a lower stone course wider than
         the apron, a soil/drainage channel at its foot and broken
         edge stones with grass tufts, so every hall/workshop/tower/
         gate/plot body sits on a foundation in the ground instead
         of a pasted picture on grass; cached once, zero frame cost */
      g.save();
      const lc1122=[[-.54,16],[-.40,4],[-.12,-2],[.18,-1],
        [.42,8],[.55,22],[.44,52],[.16,66],[-.20,63],
        [-.46,48]];
      g.beginPath();
      lc1122.forEach((pt,i)=>{const px=ox+pt[0]*w,py=oy+pt[1];
        i?g.lineTo(px,py):g.moveTo(px,py)});
      g.closePath();g.clip();
      if(!fillTex996(g,stone,ox-w*.58,oy-4,ox+w*.58,oy+72)){
        g.fillStyle='rgba(122,102,72,.95)';
        g.fillRect(ox-w*.58,oy-4,w*1.16,76);}
      g.fillStyle='rgba(46,36,22,.34)';
      g.fillRect(ox-w*.58,oy+40,w*1.16,32);
      g.restore();
      g.save();g.strokeStyle='rgba(52,40,24,.6)';
      g.lineWidth=5;g.lineJoin='round';g.beginPath();
      lc1122.forEach((pt,i)=>{const px=ox+pt[0]*w,py=oy+pt[1];
        i?g.lineTo(px,py):g.moveTo(px,py)});
      g.closePath();g.stroke();
      /* drainage channel along the foot, entrance stays clear */
      g.strokeStyle='rgba(70,54,32,.55)';g.lineWidth=7;
      g.lineCap='round';g.beginPath();
      g.moveTo(ox-w*.50,oy+58);g.lineTo(lex-72,oy+64);
      g.moveTo(lex+72,oy+64);g.lineTo(ox+w*.50,oy+56);
      g.stroke();
      g.strokeStyle='rgba(120,170,190,.35)';g.lineWidth=3;
      g.beginPath();
      g.moveTo(ox-w*.46,oy+57);g.lineTo(lex-76,oy+63);
      g.moveTo(lex+76,oy+63);g.lineTo(ox+w*.46,oy+55);
      g.stroke();
      /* broken edge stones + tufts on the lower course rim */
      for(let i=0;i<9;i++){
        const fx=-.48+i*.12,px=ox+fx*w;
        if(Math.abs(px-lex)<78)continue;
        const py=oy+52+((i*29)%13)-6;
        g.fillStyle=i%2?'#8a7350':'#77603f';
        g.beginPath();g.moveTo(px-12,py+4);g.lineTo(px-5,py-6);
        g.lineTo(px+8,py-6);g.lineTo(px+13,py+3);
        g.lineTo(px+4,py+8);g.lineTo(px-7,py+7);
        g.closePath();g.fill();
        g.strokeStyle='rgba(74,122,52,.8)';g.lineWidth=2.4;
        for(let k=-1;k<=1;k++){g.beginPath();
          g.moveTo(px+k*6,py+6);
          g.quadraticCurveTo(px+k*8,py-4,px+k*11,py-12);
          g.stroke()}
      }
      g.restore();
      g.save();g.fillStyle='rgba(112,88,52,.30)';
      g.beginPath();
      g.moveTo(ox-w*.48,oy-4);g.lineTo(ox+w*.44,oy-8);
      g.lineTo(ox+w*.52,oy+22);g.lineTo(ox+w*.20,oy+38);
      g.lineTo(ox-w*.30,oy+34);g.lineTo(ox-w*.50,oy+14);
      g.closePath();g.fill();g.restore();
      if(st===2){
        /* contact shadow under every drawn frame post */
        g.save();g.fillStyle='rgba(20,26,12,.34)';
        for(const px of[ox-w*.36,ox+w*.36,lex-54,lex+54]){
          g.beginPath();g.ellipse(px+6,oy+5,24,8,0,0,7);
          g.fill();
        }
        g.restore();
      }
      /* v1020 contact strip joins body to footing: no separate
         foundation floating under a transparent-looking house */
      g.save();g.fillStyle='rgba(20,26,12,.30)';
      g.beginPath();
      g.moveTo(ox-w*.46,oy-8);g.lineTo(ox+w*.44,oy-8);
      g.lineTo(ox+w*.48,oy+12);g.lineTo(lex+58,oy+16);
      g.lineTo(lex-58,oy+16);g.lineTo(ox-w*.50,oy+12);
      g.closePath();g.fill();g.restore();
      if(st>=3){
        /* v1009 irregular stone foundation apron under the real
           diamond base, city method: the body sits in a seated
           stone footing, never a pasted picture on grass */
        g.save();g.beginPath();
        const fp=[[-.45,0],[-.32,-14],[-.10,-20],[.15,-19],
          [.35,-7],[.46,6],[.37,27],[.13,38],[-.17,36],
          [-.39,25]]; /* v1021 tighter apron, no big trapezoid */
        fp.forEach((pt,i)=>{const px=ox+pt[0]*w,py=oy+pt[1];
          i?g.lineTo(px,py):g.moveTo(px,py)});
        g.closePath();g.clip();g.globalAlpha=.88;
        if(!fillTex996(g,stone,ox-w*.52,oy-18,ox+w*.52,oy+50)){
          g.fillStyle='rgba(150,132,102,.9)';
          g.fillRect(ox-w*.52,oy-18,w*1.04,68);
        }
        g.restore();
        g.save();g.strokeStyle='rgba(62,48,28,.55)';
        g.lineWidth=5;g.lineJoin='round';g.beginPath();
        fp.forEach((pt,i)=>{const px=ox+pt[0]*w,py=oy+pt[1];
          i?g.lineTo(px,py):g.moveTo(px,py)});
        g.closePath();g.stroke();g.restore();
        g.save();g.beginPath();
        g.moveTo(lex-54,oy-2);g.lineTo(lex+54,oy-2);
        g.lineTo(lex+68,oy+40);g.lineTo(lex-68,oy+40);
        g.closePath();g.clip();g.globalAlpha=.78;
        if(!fillTex996(g,stone,lex-84,oy-4,lex+84,oy+50)){
          g.fillStyle='rgba(166,148,116,.95)';
          g.fillRect(lex-84,oy-4,168,54);
        }
        g.restore();
        g.save();g.strokeStyle='rgba(43,30,16,.62)';
        g.lineWidth=6;g.lineCap='round';g.beginPath();
        g.moveTo(ox-w*.42,oy-4);g.lineTo(lex-54,oy-4);
        g.moveTo(lex+54,oy-4);g.lineTo(ox+w*.42,oy-4);
        g.stroke();g.restore();
      }
      groundJoinCache1003.set(key,c);
    }
    x.save();x.imageSmoothingEnabled=true;
    x.imageSmoothingQuality=pieceSmoothing1120();
    x.drawImage(c,cx-c.width/2,base-34);x.restore();
  }
  function frontJoin998(cx,base,w,ex,seed){
    /* real env pieces overlap the bottom corners after the body,
       like hedges/flowers baked around city buildings; the
       measured entrance stays completely clear */
    const spots=[[-.44,'flower',68],[.45,'grass',62]];
    spots.forEach((s,i)=>{
      const px=cx+w*s[0];
      if(Math.abs(px-ex)<92)return;
      /* v1014 cached prop sprite, no per-frame atlas downscale */
      drawProp1012({type:s[1],x:px,y:base+13+(i%2)*9,
        size:s[2],seed:seed+i*131});
    });
  }
  const fadeCache1003=new Map();
  function fadedPiece1003(key,img,r,w,h){
    /* v1003 upper body fades with a soft vertical gradient, so
       hero-behind readability never prints a horizontal seam or
       transparent band across facade/gate. Cached per piece. */
    let c=fadeCache1003.get(key);
    if(c)return c;
    if(typeof document==='undefined'||!document.createElement)
      return null;
    c=document.createElement('canvas');
    c.width=Math.max(2,Math.ceil(w));
    c.height=Math.max(2,Math.ceil(h));
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
    g.drawImage(img,r[0],r[1],r[2],r[3],0,0,c.width,c.height);
    if(g.createLinearGradient){
      const grad=g.createLinearGradient(0,0,0,c.height);
      if(grad&&typeof grad.addColorStop==='function'){
        grad.addColorStop(0,'rgba(0,0,0,.42)');
        grad.addColorStop(.55,'rgba(0,0,0,.42)');
        grad.addColorStop(.75,'rgba(0,0,0,1)');
        g.globalCompositeOperation='destination-out';
        g.fillStyle=grad;g.fillRect(0,0,c.width,c.height);
      }
    }
    fadeCache1003.set(key,c);return c;
  }
  /* v1005 stage truth: the detailed sheet leaked future stages
     (type1-3 stage1 broken fragments, several stage2 complete
     houses, stage3 roofs). Every type now shows only its own
     stage: 1 foundation, 2 timber frame, 3 own walls/door/
     windows under the open frame with no roof, 4 roof/body
     unfinished, 5 complete. Same city method every stage:
     separate tight piece, cleaned edge, coordinated ground,
     foundation/threshold, directional contact shadow, depth,
     measured entrance, exact footprint collision. */
  const FOUNDATION1005=[4,5,6,4,5,6,7,8,9,10,11,12,13,14,15,16,
    17,18,19,20];
  const FRAME1005=[1,2,3,4,4,6,6,8,9,10,11,12,13,14,14,13,12,
    18,18,20];
  const wallCache1005=new Map();
  function stagePiece1005(type,stage){
    if(!newMeta1000||!newMeta1000.rects)return null;
    const t=Math.max(1,Math.min(20,type));
    const st=Math.max(1,Math.min(5,stage));
    const rectOf=(tt,ss)=>newMeta1000.rects['h'+tt+'s'+ss];
    if(st===1){
      const r=rectOf(FOUNDATION1005[t-1],1);
      return r?{img:newImg1000,r,sw:r[2],sh:r[3],
        source:'foundation'+FOUNDATION1005[t-1]}:null;
    }
    if(st===2){
      const r=rectOf(FRAME1005[t-1],2);
      return r?{img:newImg1000,r,sw:r[2],sh:r[3],
        source:'frame'+FRAME1005[t-1]}:null;
    }
    if(st===3&&t!==1&&t!==9){
      let c=wallCache1005.get(t);
      if(!c){
        const wall=rectOf(t,4),frame=rectOf(FRAME1005[t-1],2);
        if(!wall||!frame||typeof document==='undefined'||
           !document.createElement)return null;
        c=document.createElement('canvas');
        c.width=wall[2];c.height=wall[3];
        const g=c.getContext('2d');
        g.imageSmoothingEnabled=true;
        g.imageSmoothingQuality='medium';
        /* open timber frame first, then this house's own walls
           below the eave line: door/windows real, roof absent */
        g.drawImage(newImg1000,frame[0],frame[1],frame[2],
          frame[3],0,0,c.width,c.height);
        g.save();g.beginPath();
        const pts=[[0,.68],[.18,.60],[.42,.53],[.72,.56],[1,.62]];
        pts.forEach((pt,i)=>{
          const px=pt[0]*c.width,py=pt[1]*c.height;
          i?g.lineTo(px,py):g.moveTo(px,py);
        });
        g.lineTo(c.width,c.height);g.lineTo(0,c.height);
        g.closePath();g.clip();
        g.drawImage(newImg1000,wall[0],wall[1],wall[2],wall[3],
          0,0,c.width,c.height);
        g.restore();
        wallCache1005.set(t,c);
      }
      return{img:c,r:[0,0,c.width,c.height],sw:c.width,
        sh:c.height,source:'walls'+t};
    }
    const r=rectOf(t,st);
    return r?{img:newImg1000,r,sw:r[2],sh:r[3],
      source:'own'+t+'s'+st}:null;
  }
  function stageWidth1005(type,stage){
    const geo=geom996(type),piece=stagePiece1005(type,stage);
    if(!piece)return geo.w;
    /* own walls/roof/complete pieces keep the finished house's
       exact scale; foundation/frame span the plot footprint */
    if(stage>=3){
      const fin=newMeta1000.rects['h'+type+'s5'];
      if(fin)return geo.w*piece.sw/fin[2];
    }
    return geo.w;
  }
  function stageHeight1005(type,stage){
    const geo=geom996(type),piece=stagePiece1005(type,stage);
    return piece?stageWidth1005(type,stage)*piece.sh/piece.sw:
      geo.h;
  }
  const housePieceCache1010=new Map();
  function scaledPiece1010(type,st,piece,w,h){
    /* v1010 city method, one exact piece: pre-scale the
       approved NEW stage piece once to its drawn city size;
       every frame is a 1:1 blit, never a high-smoothing atlas
       downscale of a 2048x4276 sheet per building */
    const low1047=false; /* v1173 perfScale variant switch rebuilt house pieces mid-walk and read as semi-transparent pop-in (workshop after battle); one full cached piece always */
    const key=piece.source+'|'+Math.round(w)+'x'+Math.round(h)+
      (low1047?'|low1120':''); /* v1120 live v1119 buildings blurry: 35% house variant upscaled ~2.9x world bought blur, dest px unchanged; 70% cached variant stays sharp, full returns sustained */
    let c=housePieceCache1010.get(key);
    if(c)return c;
    if(typeof document==='undefined'||!document.createElement)
      return null;
    c=document.createElement('canvas');
    c.width=Math.max(2,Math.ceil(w*(low1047?.7:1)));
    c.height=Math.max(2,Math.ceil(h*(low1047?.7:1)));
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=true;
    g.imageSmoothingQuality=low1047?'medium':'high';
    g.drawImage(piece.img,piece.r[0],piece.r[1],piece.r[2],
      piece.r[3],0,0,c.width,c.height);
    housePieceCache1010.set(key,c);
    while(housePieceCache1010.size>220)
      housePieceCache1010.delete(
        housePieceCache1010.keys().next().value);
    return c;
  }
  /* v1006 drawn-stage footprint for every type: collision follows
     what is actually built at this stage, exactly like the city
     footprint follows the drawn building body. */
  function stageFootprint1006(type,stage){
    const geo=geom996(type);
    const st=Math.max(1,Math.min(5,stage||5));
    const w=stageWidth1005(type,st);
    if(st===1)return{stage:st,w,halfW:w*.40,top:54,bottom:8,
      entranceHalf:38,entranceTop:34,posts:null};
    if(st===2)return{stage:st,w,halfW:w*.44,top:92,bottom:8,
      entranceHalf:42,entranceTop:92,
      posts:[-.36,.36],postHalf:18};
    if(st===3)return{stage:st,w,halfW:w*.43,top:104,bottom:8,
      entranceHalf:42,entranceTop:64,posts:null};
    if(st===4)return{stage:st,w,halfW:w*.44,top:112,bottom:8,
      entranceHalf:42,entranceTop:64,posts:null};
    return{stage:st,w:geo.w,halfW:geo.w*.44,top:118,bottom:8,
      entranceHalf:42,entranceTop:64,posts:null};
  }
  function stageSolid1006(px,py,type,stage,cx,base){
    const geo=geom996(type);
    const fp=stageFootprint1006(type,stage);
    const ex=cx+(geo.entrance-.5)*geo.w;
    if(py<=base-fp.top||py>=base+fp.bottom)return false;
    if(fp.posts){
      /* timber frame: only the drawn post clusters are solid;
         the frame interior and measured entrance stay open */
      const postXs=fp.posts.map(f=>cx+fp.w*f)
        .concat([ex-54,ex+54]);
      return postXs.some(postX=>
        Math.abs(px-postX)<fp.postHalf);
    }
    return Math.abs(px-cx)<fp.halfW&&
      !(Math.abs(px-ex)<fp.entranceHalf&&
        py>base-fp.entranceTop);
  }
  function drawHouse996(type,cx,base,stage,frac,layer){
    const geo=geom996(type);
    const ex=cx+(geo.entrance-.5)*geo.w;
    if(!newReady1000())return false;
    if(!layer||layer==='all'){
      /* v1007 one building, two depth entities exactly like the
         city: ground join/foundation/stage design under living
         bodies, drawn body at its real base in front of them */
      drawHouse996(type,cx,base,stage,frac,'ground');
      return drawHouse996(type,cx,base,stage,frac,'body');
    }
    const st=stage==null||stage>=5?5:Math.max(1,stage+1);
    if(layer==='ground')groundJoin998(cx,base,geo.w,ex,st);
    const piece=stagePiece1005(type,st);
    if(!piece)return false;
    const r=piece.r,w=stageWidth1005(type,st),
      h=w*piece.sh/piece.sw;
    const scaled1010=scaledPiece1010(type,st,piece,w,h);
    const behind=Math.abs(hero.x-cx)<w*.40&&
      hero.y<base-18&&hero.y>base-h; /* v1173 workshop read semi-transparent after battle while hero merely stood north of it; fade only when the body truly overlaps him */ /* v1028 hero behind wall/foundation readable, never hidden */
    const heroOver1016=()=>{
      /* v1021 hero behind a building is revealed by the fade
         plus his ground ring and name plate only: redrawing
         the whole body over the faded hall read as standing
         on its roof edge live */
      rideBridge1026(hero.x,hero.y,()=>{
        if(typeof drawHeroRing==='function')drawHeroRing();
        /* v1100 live v1099: name showed twice (and on the roof)
           behind a hall: drawHero already queued the one hero
           plate, flushed over the faded body; only the ground
           ring is redrawn here, never a second plate */});};
    const blit=(alpha,topFrac)=>{
      if(topFrac>=1)return;
      x.save();x.globalAlpha=alpha;
      x.imageSmoothingEnabled=true;
      x.imageSmoothingQuality=pieceSmoothing1120(); /* v1120 house blit never 'low' smoothing (blur live v1119) */
      if(scaled1010)
        x.drawImage(scaled1010,0,scaled1010.height*topFrac,
          scaled1010.width,scaled1010.height*(1-topFrac),
          cx-w/2,base-h+h*topFrac,w,h*(1-topFrac));
      else
        x.drawImage(piece.img,r[0],r[1]+r[3]*topFrac,
          r[2],r[3]*(1-topFrac),cx-w/2,base-h+h*topFrac,
          w,h*(1-topFrac));
      x.restore();
    };
    if(layer==='ground'){
      if(st<5){
        const f=Math.max(0,Math.min(1,frac||0));
        /* only this stage's design, faint from its first moment,
           under the hero like a marked city plot; the stage1
           foundation itself is ground the hero can stand on */
        blit(.24,0);
        if(st===1)blit(1,1-Math.max(.10,f));
      }
      return true;
    }
    if(st===1)return true; /* foundation drawn as ground */
    if(st<5){
      const f=Math.max(0,Math.min(1,frac||0));
      const grownTop=1-Math.max(.10,f);
      if(behind){
        /* v1011 uniform fade: no split/gradient transparent seam,
           hero readable behind every construction stage */
        blit(.48,grownTop);heroOver1016(); /* v1180 hero readable, building not ghost rectangle */
      }else{
        /* solid part grows bottom-up with materials/timer over
           the faint stage design already drawn as ground */
        blit(1,grownTop);
        if(st>=4)
          frontJoin998(cx,base,geo.w,ex,
            Math.round(cx+base+type*977));
      }
    }else if(behind){
      /* v1011 uniform fade, hero never invisible behind gate */
      blit(.48,0);heroOver1016();
    }else{
      blit(1,0);
      frontJoin998(cx,base,geo.w,ex,Math.round(cx+base+type*977));
    }
    return true;
  }
  const bridgeSprite1014=new Map();
  const BRIDGE_ACCENT1015=['#7fb069','#e9c46a','#9aa7b8',
    '#c1666b','#e9c46a','#74c0fc','#7fb069','#a3b18a',
    '#b08968','#ffd75e'];
  /* v1023 district bridge material: [dark,mid,light,beam]
     wood + [stone,stoneDark,stoneLight]; same role bodies,
     never the same pasted piece in every district */
  const BRIDGE_WOOD1023=[
    ['#4c3a1e','#7d5c30','#a37c46','#5d4525'],
    ['#5a3a18','#96682f','#c08d45','#6e4a20'],
    ['#3d3428','#6b5a44','#8f7a5c','#4c4032'],
    ['#4a2418','#7c4030','#a65a40','#5c2e20'],
    ['#5c421c','#9a7434','#c49a52','#6e5226'],
    ['#4a3c26','#7a6a48','#a08c62','#5a4c34'],
    ['#42301c','#71522c','#96703e','#503a22'],
    ['#463620','#77603c','#9c8256','#54442c'],
    ['#36281c','#5f4630','#826244','#423222'],
    ['#503014','#8a5a24','#b57f38','#623c1a']];
  const BRIDGE_STONE1023=[
    ['#8d8a76','#5f5c4c','#b8b49c'],['#9a8a6e','#6a5c46','#c2b090'],
    ['#7e8288','#54585e','#a8adb2'],['#96786a','#664c40','#bfa08e'],
    ['#a08c62','#706040','#c8b488'],['#8a948e','#5c6660','#b4beb6'],
    ['#8d8577','#5f584c','#b8b0a0'],['#8d8a7a','#605e50','#b6b2a2'],
    ['#7a7268','#504a42','#a29a8e'],['#9a8a72','#6a5c48','#c4b498']];
  function bridgePalette1023(d){
    const i=((d||8)-1+10)%10;
    return{wood:BRIDGE_WOOD1023[i],stone:BRIDGE_STONE1023[i],
      accent:BRIDGE_ACCENT1015[i]};}
  function bridgeCamber1024(len,dy,kind1022){
    /* v1024 gentle footbridge camber in px: zero at both
       thresholds, highest at mid-span; never a warp, the
       walking axis and collision stay perfectly straight */
    const peak=kind1022==='avenue'?40:
      kind1022==='garden'?33:26; /* v1031 camber felt live, hero rides exact same curve */
    const t=Math.max(0,Math.min(1,(dy+len/2)/len));
    const lift1024=peak*Math.sin(Math.PI*t);
    return lift1024<.001?0:lift1024;}
  function bridgeLift1025(px,py){
    /* v1025 exact deck height under a point: the hero rides
       the same camber the boards and rails are drawn with,
       zero at both thresholds, peak at mid-span, and zero
       everywhere off the deck so land walking never floats */
    if(!bridgeReady996())return 0;
    const d=districtAt996(px,py);
    if(!WATER_DISTRICTS.has(d))return 0;
    const r=rect996(d),cy=r.y+CANAL_Y,lx=px-r.x;
    for(const bx of BRIDGES1011){
      const g=bridgeGeom1011(bx);
      if(Math.abs(lx-bx)<=g.half&&Math.abs(py-cy)<g.len/2)
        return bridgeCamber1024(g.len,py-cy,g.kind);}
    return 0;}
  function rideBridge1026(px,py,draw){
    /* v1026 active-renderer lift: shift only the drawing, so
       feet/ring/name/dust sit on the cambered boards while
       the ground position, depth sort, collision and save
       stay on the straight axis; zero off deck/thresholds */
    const lift1026=bridgeLift1025(px,py);
    if(!lift1026)return draw();
    x.save();x.translate(0,-lift1026);
    try{return draw()}finally{x.restore()}}
  function bridgePostYs1019(len){
    /* v1019 even post spacing: the old 44px march left a
       64px last span on the avenue bridge, one reason it
       read warped beside the even smaller bridges */
    const spans=Math.max(3,Math.round(len/44)),out=[];
    for(let i=0;i<=spans;i++)
      out.push(-len/2+28+(len-56)*i/spans); /* v1021 posts stop short of abutments: entry funnel open */
    return out;
  }
  function bridgeSegments1019(len){
    const ys=bridgePostYs1019(len),out=[];
    for(let i=0;i<ys.length-1;i++)
      out.push({index:i,y0:ys[i],y1:ys[i+1]});
    return out;
  }
  function bridgePiece1015(w,len,d,front,kind1022){
    const mode1019=front===true?'railLast':(front||'deck');
    const key=w+'|'+len+'|'+d+'|'+mode1019+'|'+(kind1022||'avenue');
    let spr=bridgeSprite1014.get(key);
    if(spr)return spr;
    const bg=kind1022==='garden'?{rail:74,half:88}:
      kind1022==='plot'?{rail:54,half:68}:{rail:94,half:110};
    /* v1020 tight crop, city sprite method: a rail span used
       to blit a full bridge-height mostly transparent canvas
       (five of them per avenue bridge, every frame -- FPS).
       Deck and every span now carry only their real body plus
       lantern/post margin, with the offset kept on the piece. */
    const fullW1020=w+76,fullH1020=len+104;
    const cx=fullW1020/2,cy=fullH1020/2;
    const top=cy-len/2,bottom=cy+len/2,half=bg.half;
    let seg1020=null,cropX1020,cropY1020,cropW1020,cropH1020;
    if(mode1019==='deck'){
      cropX1020=cx-half-42;cropY1020=top-46;
      cropW1020=half*2+84;cropH1020=len+92; /* v1028 tight deck blit */
    }else{
      const segs1020=bridgeSegments1019(len);
      seg1020=mode1019==='railLast'?
        segs1020[segs1020.length-1]:
        segs1020[Math.max(0,Math.min(segs1020.length-1,
          Number(String(mode1019).replace('rail',''))||0))];
      cropX1020=cx-half-20;
      cropY1020=cy+seg1020.y0-122; /* v1039 crop keeps top rail+post cap (live v1033 rail absent) */
      cropW1020=half*2+40; /* v1028 tight rail span blit */
      cropH1020=(seg1020.y1-seg1020.y0)+136;
    }
    spr=document.createElement('canvas');
    spr.width=cropW1020;spr.height=cropH1020;
    spr._dx1020=cropX1020-fullW1020/2;
    spr._dy1020=cropY1020-fullH1020/2;
    const g=spr.getContext('2d');
    g.translate(-cropX1020,-cropY1020);
    const pal1023=bridgePalette1023(d),accent=pal1023.accent,
      wood1023=pal1023.wood,stone1023=pal1023.stone;
    const cam1024=dy=>bridgeCamber1024(len,dy,kind1022);
    const rr=(px,py,pw,ph,r)=>{
      g.beginPath();g.moveTo(px+r,py);
      g.lineTo(px+pw-r,py);g.quadraticCurveTo(px+pw,py,px+pw,py+r);
      g.lineTo(px+pw,py+ph-r);
      g.quadraticCurveTo(px+pw,py+ph,px+pw-r,py+ph);
      g.lineTo(px+r,py+ph);g.quadraticCurveTo(px,py+ph,px,py+ph-r);
      g.lineTo(px,py+r);g.quadraticCurveTo(px,py,px+r,py);
      g.closePath();};
    const post=(px,baseY,hgt)=>{
      g.fillStyle='rgba(18,24,14,.30)';
      g.beginPath();g.moveTo(px-14,baseY+2);
      g.lineTo(px+16,baseY);g.lineTo(px+22,baseY+8);
      g.lineTo(px-6,baseY+10);g.closePath();g.fill();
      g.fillStyle=wood1023[3];g.fillRect(px-7,baseY-hgt,14,hgt);
      g.fillStyle=wood1023[2];g.fillRect(px-7,baseY-hgt,5,hgt);
      g.fillStyle=wood1023[0];
      g.fillRect(px-11,baseY-hgt-9,22,10);
      g.fillStyle=wood1023[2];
      g.fillRect(px-11,baseY-hgt-9,22,4);};
    const lantern=(px,py,side)=>{
      g.fillStyle='rgba(255,205,105,.16)';
      g.beginPath();g.arc(px,py,30,0,7);g.fill();
      g.fillStyle='rgba(255,205,105,.20)';
      g.beginPath();g.arc(px,py,19,0,7);g.fill();
      g.strokeStyle=wood1023[0];g.lineWidth=4;
      g.beginPath();g.moveTo(px-side*18,py-24);
      g.lineTo(px,py-24);g.lineTo(px,py-13);g.stroke();
      g.fillStyle='#2f2113';g.fillRect(px-9,py-14,18,24);
      g.fillStyle='#ffd98a';g.fillRect(px-6,py-10,12,16);
      g.fillStyle=accent;g.fillRect(px-11,py-18,22,5);};
    if(mode1019!=='deck'){
      /* v1019 every rail span is a separate depth entity at
         its south post base, exactly like fence runs and city
         props: spans south of the hero stand in front of him,
         spans north of him stay behind, and he never paints
         over a rail/post. Entrances between corner posts stay
         completely open. */
      const segs=bridgeSegments1019(len);
      const seg=seg1020;
      const y0=cy+seg.y0-cam1024(seg.y0),
        y1=cy+seg.y1-cam1024(seg.y1);
      for(const side of[-1,1]){
        const px=cx+side*bg.rail;
        g.lineCap='round';
        for(const lift of[84,50]){ /* v1031 tall rails, curved with deck not straight chords */
          const rx2=px-side*(lift>60?8:5);
          for(const pass1031 of[[wood1023[0],11,0],[wood1023[2],6,-3]]){
            g.strokeStyle=pass1031[0];g.lineWidth=pass1031[1];
            g.beginPath();
            for(let i1031=0;i1031<=6;i1031++){
              const dy1031=seg.y0+(seg.y1-seg.y0)*i1031/6;
              const yy1031=cy+dy1031-cam1024(dy1031)-lift+pass1031[2];
              i1031?g.lineTo(rx2,yy1031):g.moveTo(rx2,yy1031);}
            g.stroke();}}
        /* v1022 straight entry return, parallel to the deck:
           the v1021 diagonal wing bent the silhouette
           and read warped; a straight return at the deck edge
           keeps the entrance open and the axis true */
        if(seg.index===0||seg.index===segs.length-1){
          const wy=seg.index===0?y0:y1;
          /* v1039 live v1033 corner discontinuous + south rail
             absent: return rail continues the SAME rail line
             (was 15-17px outside it) all the way to the bank
             landing, not a 26px stub at the corner post */
          const ey=(seg.index===0?top:bottom)-
            cam1024((seg.index===0?top:bottom)-cy);
          /* ends at deck edge: never crosses canal promenade */
          const ex2=px-side*8;
          for(const lift of[78,46]){ /* v1031 entry return same tall rail */
            g.strokeStyle=wood1023[0];g.lineWidth=9;
            g.beginPath();g.moveTo(ex2,wy-lift);
            g.lineTo(ex2,ey-lift+6);g.stroke();
            g.strokeStyle=wood1023[2];g.lineWidth=5;
            g.beginPath();g.moveTo(ex2,wy-lift-2);
            g.lineTo(ex2,ey-lift+4);g.stroke();}
          /* v1033 live: entry-return corner post + lantern base
             sat in the mouth and stuck the hero; return rail
             ends free, first rail post (inset 28) carries it */
          if(kind1022==='avenue'){
            const capY1033=seg.index===0?y0:y1;
            g.fillStyle='#9a927f';
            g.fillRect(px-13,capY1033-105,26,9);
            g.fillStyle='#c9c0aa';
            g.fillRect(px-13,capY1033-105,26,4);}
        }
        /* v1022 garden bridges carry flower boxes + vines on
           the rails, district accent blooms, never on deck */
        if(kind1022==='garden'&&seg.index>0&&
           seg.index<segs.length-1){
          const fy=(y0+y1)/2; /* already camber-lifted */
          g.fillStyle=wood1023[3];
          g.fillRect(px-side*16-4,fy-34,26,12);
          g.fillStyle=accent;
          for(let i=0;i<4;i++){
            g.beginPath();
            g.arc(px-side*16+1+i*6,fy-36-(i%2)*4,4.4,0,7);
            g.fill();}
          g.strokeStyle='#4d7a35';g.lineWidth=3;
          g.beginPath();g.moveTo(px-side*10,y0-30);
          g.quadraticCurveTo(px-side*20,fy-24,px-side*10,y1-30);
          g.stroke();}
        if(seg.index===0)post(px,y0,96);
        post(px,y1,seg.index===segs.length-1?96:86); /* v1031 posts carry tall rail */
        if(seg.index===0)
          lantern(px+side*5,top+34-cam1024(top+34-cy),side); /* v1033 lamp on outer post face, never in entrance mouth */
        if(seg.index===segs.length-1)
          lantern(px+side*5,bottom-62-cam1024(bottom-62-cy),
            side);
        g.fillStyle=accent;
        for(const fy of[.34,.66]){
          const by2=top+len*fy-84-cam1024(top+len*fy-cy);
          if(by2<y0-84||by2>=y1-84)continue;
          g.beginPath();g.moveTo(px-side*4,by2);
          g.lineTo(px-side*24,by2+7);
          g.lineTo(px-side*4,by2+16);g.closePath();g.fill();}}
      bridgeSprite1014.set(key,spr);return spr;
    }
    /* v1023 reflection streaks + riprap where the abutment
       meets the water: the landing sits in the canal, it is
       not a rectangle pasted on the bank */
    for(const side of[-1,1]){
      for(let i=0;i<5;i++){
        const ry=cy-52+i*26+((d*7+i*3)%7);
        g.fillStyle=i%2?'rgba(220,245,255,.20)':
          'rgba(255,226,170,.16)';
        g.beginPath();
        g.moveTo(cx+side*(half+5),ry);
        g.lineTo(cx+side*(half+22),ry+3);
        g.lineTo(cx+side*(half+18),ry+8);
        g.lineTo(cx+side*(half+4),ry+6);
        g.closePath();g.fill();}
      for(const end of[-1,1])
        for(let i=0;i<4;i++){
          const rx=cx+side*(half+16+i*7),
            ry=cy+end*(56+i*6);
          g.fillStyle=stone1023[i%3];
          g.beginPath();
          g.moveTo(rx-9,ry+4);g.lineTo(rx-3,ry-5);
          g.lineTo(rx+8,ry-4);g.lineTo(rx+11,ry+4);
          g.lineTo(rx,ry+8);g.closePath();g.fill();
          g.strokeStyle='rgba(220,245,255,.35)';
          g.lineWidth=2;g.beginPath();
          g.moveTo(rx-13,ry+10);g.lineTo(rx+14,ry+10);
          g.stroke();}}
    /* shadow cast on the water, shaped by the deck itself */
    g.fillStyle='rgba(7,30,38,.30)';
    g.beginPath();g.moveTo(cx-half+10,cy-62);
    g.lineTo(cx+half+16,cy-54);g.lineTo(cx+half+22,cy+58);
    g.lineTo(cx-half+18,cy+66);g.closePath();g.fill();
    g.fillStyle='rgba(7,30,38,.18)';
    g.beginPath();g.moveTo(cx-half+22,cy-48);
    g.lineTo(cx+half+12,cy-42);g.lineTo(cx+half+16,cy+48);
    g.lineTo(cx-half+28,cy+54);g.closePath();g.fill();
    /* stone abutments seated into both banks, wider than the
       deck and joined to the stone approaches, never slabs */
    for(const end of[-1,1]){
      const ey=end<0?top:bottom;
      const y0=end<0?ey-34:ey-30,y1=end<0?ey+32:ey+34;
      g.beginPath();
      g.moveTo(cx-half-18,y0);g.lineTo(cx+half+18,y0);
      g.lineTo(cx+half+18,y1);g.lineTo(cx-half-18,y1);
      g.closePath();
      g.fillStyle=stone1023[0];g.fill();
      g.strokeStyle='rgba(62,54,42,.65)';g.lineWidth=3;g.stroke();
      g.save();g.clip();
      g.strokeStyle='rgba(70,62,50,.45)';g.lineWidth=3;
      for(let i=1;i<4;i++){
        g.beginPath();g.moveTo(cx-half-16,y0+i*16);
        g.lineTo(cx+half+16,y0+i*16);g.stroke();}
      for(let i=-3;i<=3;i++){
        g.beginPath();g.moveTo(cx+i*34+(end<0?8:-8),y0);
        g.lineTo(cx+i*34-(end<0?8:-8),y1);g.stroke();}
      g.fillStyle='rgba(255,246,214,.16)';
      g.fillRect(cx-half-16,y0,half*2+52,12);
      g.restore();
      /* moss, pebbles and grass where stone meets bank */
      for(const side of[-1,1]){
        const gx=cx+side*(half+18),gy=end<0?top-20:bottom+20;
        g.fillStyle=accent;g.globalAlpha=.55;
        g.beginPath();g.moveTo(gx-19,gy+4);g.lineTo(gx-6,gy-8);g.lineTo(gx+14,gy-6);g.lineTo(gx+20,gy+5);g.lineTo(gx+2,gy+10);g.closePath();g.fill();
        g.globalAlpha=1;g.strokeStyle='#5d7d3c';g.lineWidth=3;
        for(let i=-2;i<=2;i++){
          g.beginPath();g.moveTo(gx+i*6,gy+5);
          g.lineTo(gx+i*8,gy-11-Math.abs(i)*2);g.stroke();}
        g.fillStyle='#a79d8c';
        g.beginPath();g.ellipse(gx-side*16,gy+8,9,5,0,0,7);g.fill();}}
    /* v1023 symmetric stone wing walls into both banks +
       worn landing fan joining the approach: straight axis,
       entrances open, plaza bridge still clear of the hall */
    for(const end of[-1,1]){
      const ey=end<0?top:bottom;
      g.fillStyle=stone1023[2];g.globalAlpha=.92;
      g.beginPath();
      g.moveTo(cx-half-24,ey+end*30);
      g.lineTo(cx+half+24,ey+end*30);
      g.lineTo(cx+half+8,ey+end*54);
      g.lineTo(cx-half-8,ey+end*54);
      g.closePath();g.fill();g.globalAlpha=1;
      g.strokeStyle='rgba(70,62,50,.40)';g.lineWidth=3;
      for(const fx of[-.55,0,.55]){
        g.beginPath();
        g.moveTo(cx+fx*half*1.6,ey+end*32);
        g.lineTo(cx+fx*half*1.25,ey+end*52);g.stroke();}
      for(const side of[-1,1]){
        g.beginPath();
        g.moveTo(cx+side*(half+6),ey+end*18);
        g.lineTo(cx+side*(half+40),ey+end*48);
        g.lineTo(cx+side*(half+40),ey-end*22);
        g.lineTo(cx+side*(half+14),ey-end*28);
        g.closePath();
        g.fillStyle=stone1023[0];g.fill();
        g.strokeStyle='rgba(62,54,42,.65)';g.lineWidth=3;
        g.stroke();
        g.strokeStyle='rgba(70,62,50,.45)';
        g.beginPath();
        g.moveTo(cx+side*(half+12),ey+end*6);
        g.lineTo(cx+side*(half+38),ey+end*30);
        g.moveTo(cx+side*(half+16),ey-end*12);
        g.lineTo(cx+side*(half+39),ey+end*8);
        g.stroke();
        g.fillStyle=stone1023[2];
        g.fillRect(side<0?cx-half-40:cx+half+30,
          ey+end*40-4,10,8);}}
    /* v1017 real volume, city method: east side face and
       south end face under the deck, support piles standing
       in the water with cross braces -- never a flat slab */
    g.fillStyle=wood1023[0];
    g.beginPath();
    for(let i1024=0;i1024<=8;i1024++){
      const yy1024=top+len*i1024/8;
      const xx1024=cx+half,yl1024=yy1024-cam1024(yy1024-cy);
      if(i1024===0)g.moveTo(xx1024,yl1024);
      else g.lineTo(xx1024,yl1024);}
    for(let i1024=8;i1024>=0;i1024--){
      const yy1024=top+len*i1024/8;
      g.lineTo(cx+half+11,yy1024+11-cam1024(yy1024-cy));}
    g.closePath();g.fill();
    g.strokeStyle=wood1023[3];g.lineWidth=4;g.lineCap='round';
    g.beginPath();
    for(let i1024=0;i1024<=8;i1024++){
      const yy1024=top+len*i1024/8;
      const yl1024=yy1024-cam1024(yy1024-cy);
      if(i1024===0)g.moveTo(cx+half+2,yl1024);
      else g.lineTo(cx+half+2,yl1024);}
    g.stroke();
    g.fillStyle=wood1023[3];
    g.beginPath();
    g.moveTo(cx-half,bottom);g.lineTo(cx+half,bottom);
    g.lineTo(cx+half+11,bottom+11);g.lineTo(cx-half+11,bottom+11);
    g.closePath();g.fill();
    g.fillStyle='rgba(255,226,170,.20)';
    g.fillRect(cx-half,bottom,half*2,4);
    g.strokeStyle='rgba(20,12,4,.55)';g.lineWidth=3;
    for(let px2=cx-half+16;px2<cx+half;px2+=29){
      g.beginPath();g.moveTo(px2,bottom+1);
      g.lineTo(px2+11,bottom+11);g.stroke();}
    for(const fy of[.30,.70]){
      const py=top+len*fy;
      for(const side of[-1,1]){
        const px2=cx+side*(half-8);
        g.fillStyle='rgba(7,30,38,.35)';
        g.beginPath();g.moveTo(px2-12,py+32);
        g.lineTo(px2+18,py+30);g.lineTo(px2+24,py+38);
        g.lineTo(px2-4,py+40);g.closePath();g.fill();
        g.fillStyle=wood1023[3];g.fillRect(px2-7,py-6,14,42);
        g.fillStyle=wood1023[1];g.fillRect(px2-7,py-6,5,42);
        g.fillStyle='rgba(190,230,245,.5)';
        g.fillRect(px2-8,py+30,16,3);}}
    g.strokeStyle='rgba(58,40,18,.8)';g.lineWidth=7;
    g.lineCap='round';
    g.beginPath();
    g.moveTo(cx-half+8,top+len*.30+30);
    g.lineTo(cx+half-8,top+len*.70+30);
    g.moveTo(cx+half-8,top+len*.30+30);
    g.lineTo(cx-half+8,top+len*.70+30);g.stroke();
    /* plank deck: straight axis, worn centre, gentle light
       toward the middle, no warp and no crossbar entrance */
    g.fillStyle=wood1023[0];g.beginPath();
    for(let i1024=0;i1024<=8;i1024++){
      const yy1024=top+len*i1024/8;
      const yl1024=yy1024-cam1024(yy1024-cy);
      if(i1024===0)g.moveTo(cx-half,yl1024);
      else g.lineTo(cx-half,yl1024);}
    for(let i1024=8;i1024>=0;i1024--){
      const yy1024=top+len*i1024/8;
      g.lineTo(cx+half,yy1024-cam1024(yy1024-cy));}
    g.closePath();g.fill();
    /* v1022 boards across the walking axis, like a real
       footbridge: longitudinal strips read as a floor slab
       laid on grass. Staggered joints + grain + nails. */
    const tones=[wood1023[2],wood1023[1],wood1023[2],
      wood1023[1]]; /* district wood, no shared hardcoded tone */
    let row1022=0;
    for(let base1024=top+5;base1024<bottom-12;
        base1024+=24,row1022++){
      const py2=base1024-cam1024(base1024+12-cy);
      const ph=Math.min(21,bottom-5-base1024);
      g.fillStyle=tones[(row1022+d)%4];
      /* v1031 each board row is a sloped quad on the camber:
         flat rectangles cancelled the arch live */
      const pyTop1031=base1024-cam1024(base1024-cy),
        pyBot1031=base1024+ph-cam1024(base1024+ph-cy);
      g.beginPath();g.moveTo(cx-half+7,pyTop1031);
      g.lineTo(cx+half-7,pyTop1031);g.lineTo(cx+half-7,pyBot1031);
      g.lineTo(cx-half+7,pyBot1031);g.closePath();g.fill();
      g.strokeStyle='rgba(255,238,196,.20)';g.lineWidth=2;
      g.beginPath();g.moveTo(cx-half+9,pyTop1031+1);
      g.lineTo(cx+half-9,pyTop1031+1);g.stroke();
      g.strokeStyle='rgba(84,52,24,.40)';g.lineWidth=2;
      for(const off of[6,14]){
        if(off>=ph)continue;
        g.beginPath();g.moveTo(cx-half+16,py2+off);
        g.quadraticCurveTo(cx,py2+off+((row1022%3)-1)*2,
          cx+half-16,py2+off);g.stroke();}
      const jx1022=cx-half+34+((row1022*53+d*29)%(half*2-68));
      g.strokeStyle='rgba(62,38,18,.55)';g.lineWidth=3;
      g.beginPath();g.moveTo(jx1022,py2+2);
      g.lineTo(jx1022,py2+ph-2);g.stroke();
      g.fillStyle=wood1023[0];
      for(const nx1022 of[cx-half+18,cx+half-18]){
        g.beginPath();g.arc(nx1022,py2+ph/2,2.6,0,7);g.fill();}}
    /* v1043 twin arch ribs under the deck follow the exact
       camber and land on both abutments: the crossing reads as
       a carried footbridge, not boards laid flat on the canal.
       Baked in the cached piece, zero frame cost, entrances
       and centre stay open, rails/water unchanged. */
    for(const side1043 of[-1,1]){
      const ribX1043=cx+side1043*(half-24);
      for(const pass1043 of[[wood1023[3],13,17],
          [wood1023[1],6,13]]){
        g.strokeStyle=pass1043[0];
        g.lineWidth=pass1043[1];g.lineCap='round';
        g.beginPath();
        for(let i1043=0;i1043<=10;i1043++){
          const yy1043=top+len*i1043/10;
          const yl1043=yy1043-cam1024(yy1043-cy)+pass1043[2];
          i1043?g.lineTo(ribX1043,yl1043):
            g.moveTo(ribX1043,yl1043);}
        g.stroke();}
      for(const fy1043 of[.18,.38,.62,.82]){
        const py1043=top+len*fy1043;
        g.strokeStyle=wood1023[3];g.lineWidth=7;
        g.beginPath();
        g.moveTo(ribX1043,py1043-cam1024(py1043-cy)+16);
        g.lineTo(cx+side1043*(half-8),
          py1043-cam1024(py1043-cy)+2);g.stroke();}}
    /* support beams under the boards, felt at the edges */
    g.fillStyle='rgba(62,38,18,.28)';
    for(let py=top+34;py<bottom-18;py+=58)
      g.fillRect(cx-half+7,py-cam1024(py-cy),half*2-14,7);
    const archGlow=g.createLinearGradient(0,top,0,bottom);
    archGlow.addColorStop(0,'rgba(255,226,170,.03)');
    archGlow.addColorStop(.5,'rgba(255,226,170,.14)');
    archGlow.addColorStop(1,'rgba(255,226,170,.03)');
    g.fillStyle=archGlow;rr(cx-half+7,top+5,half*2-14,len-10,5);
    g.fill();
    for(let i1024=0;i1024<8;i1024++){
      const yy1024=top+8+(len-16)*i1024/8;
      const yl1024=yy1024-cam1024(yy1024-cy);
      g.fillStyle='rgba(255,238,196,.09)';
      g.fillRect(cx-22,yl1024,44,(len-16)/8+1);
      g.fillStyle='rgba(70,44,20,.16)';
      g.fillRect(cx-31,yl1024,6,(len-16)/8+1);
      g.fillRect(cx+25,yl1024,6,(len-16)/8+1);}
    /* side beams the rails stand on */
    for(const side of[-1,1]){
      const bx2=side<0?cx-half:cx+half-15;
      for(let i1024=0;i1024<8;i1024++){
        const yy1024=top+len*i1024/8;
        const yl1024=yy1024-cam1024(yy1024-cy);
        g.fillStyle=wood1023[3];
        g.fillRect(bx2,yl1024,15,len/8+2);
        g.fillStyle=wood1023[2];
        g.fillRect(bx2+2,yl1024,4,len/8+2);}}
    /* v1023 threshold step at both entrances: dark board,
       metal strips, worn centre -- crossing reads as a step
       onto the deck, never a slab edge */
    for(const end of[-1,1]){
      /* v1027 flush worn ramp onto the boards: the old dark
         threshold bar + metal strips read as a stone block
         step across the entrance live */
      const ty=end<0?top:bottom-16;
      const grad1027=g.createLinearGradient&&
        g.createLinearGradient(0,ty,0,ty+16);
      if(grad1027&&grad1027.addColorStop){
        grad1027.addColorStop(end<0?0:1,'rgba(255,238,196,.20)');
        grad1027.addColorStop(end<0?1:0,'rgba(62,38,18,.10)');
        g.fillStyle=grad1027;
      }else g.fillStyle='rgba(255,238,196,.14)';
      g.fillRect(cx-half+7,ty,half*2-14,16);
      g.fillStyle='rgba(255,238,196,.16)';
      g.fillRect(cx-26,ty,52,16);}
    /* v1019 rails/posts/lanterns/banners are NOT baked into
       the deck: each span draws as its own depth entity. */
    bridgeSprite1014.set(key,spr);return spr;
  }
  function drawBridge996(bx,by,len,d,front,kind1022){
    /* v1019 cached natural bridge pieces, one blit per depth
       layer: deck/abutments under the crossing hero, each
       rail span at its own south post base; entrances open */
    if(!bridgeReady996())return false;
    const w=kind1022==='garden'?196:kind1022==='plot'?150:244;
    const spr=bridgePiece1015(w,len,d||8,front,kind1022);
    const alpha1039=x.globalAlpha;x.globalAlpha=1;
    x.imageSmoothingEnabled=true;
    x.imageSmoothingQuality=pieceSmoothing1120();
    x.drawImage(spr,bx+(spr._dx1020||-spr.width/2),
      by+(spr._dy1020||-spr.height/2));
    x.globalAlpha=alpha1039; /* v1039 no save/restore per bridge span */
    /* v1021 label rides the last (front) rail span so fence/
       posts never paint over the sign */
    if(front==='rail'+(bridgeSegments1019(len).length-1)&&
       dist(hero.x,hero.y,bx,by)<460)
      label999(bx,by+len/2-6, /* v1027 role label on the deck, never identical on grass */
        kind1022==='avenue'?'🌉 پل اصلی میدان':
        kind1022==='garden'?'🌉 پل باغ':'🌉 پل زمین‌ها',
        '#bfefff',20,true);
    return true;
  }
  /* complete joined fence on the exact collision line, gate open;
     front run fades only while the hero is inside the yard behind
     it, so hero and fence both stay readable */
  const fenceCache996={};
  function fenceReady996(){
    return typeof envAtlas!=='undefined'&&
      typeof plateReady==='function'&&plateReady(envAtlas);
  }
  function fenceRun996(g,x0,y0,x1,y1){
    /* v1001 joined grounded fence: two rails connect every post
       top/mid, post feet carry contact shadow, and an internal
       wood fallback draws even before the env atlas arrives --
       never floating separate pieces */
    const dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy);
    if(len<4)return;
    /* v1147 live stretched fence strips much/full screen
       height covering the hero: a side run is vertical in
       depth, so 82px posts spaced 64px merged into one solid
       band. Side posts are shorter/narrower and spaced wider
       than their height, rails and ground gaps read between
       them; front/back runs keep the full post. */
    const vert1147=Math.abs(dy)>Math.abs(dx);
    const postH1147=vert1147?56:82,postW1147=vert1147?12:16; /* v1180 side posts readable */
    const n=Math.max(1,Math.round(len/(vert1147?72:64)));
    const px=i=>x0+dx*i/n,py=i=>y0+dy*i/n;
    g.save();g.lineCap='round';
    /* v1173 live tall vertical fence strips over hero/south
       plot: a side run's rails are screen-vertical lines, so
       11+7px rails centred on 12px posts merged into one
       solid band the full plot depth. Side rails are now
       narrow (5/4px), offset to the post edge, and broken
       into spans between posts -- ground gaps read between
       posts and the hero stays visible through the run.
       Front/back rails keep full width. */
    for(const lift of(vert1147?[42,21]:[58,34])){
      if(vert1147){
        for(let i=0;i<n;i++){
          g.strokeStyle='rgba(62,40,20,.96)';g.lineWidth=8;
          g.beginPath();g.moveTo(px(i),py(i)-lift);
          g.lineTo(px(i+1),py(i+1)-lift);g.stroke();
          g.strokeStyle='rgba(160,112,64,.98)';g.lineWidth=5;
          g.beginPath();g.moveTo(px(i),py(i)-lift-1);
          g.lineTo(px(i+1),py(i+1)-lift-1);g.stroke();
        }
      }else{
        g.strokeStyle='rgba(62,40,20,.92)';g.lineWidth=11;
        g.beginPath();g.moveTo(px(0),py(0)-lift);
        g.lineTo(px(n),py(n)-lift);g.stroke();
        g.strokeStyle='rgba(146,102,58,.98)';g.lineWidth=7;
        g.beginPath();g.moveTo(px(0),py(0)-lift-2);
        g.lineTo(px(n),py(n)-lift-2);g.stroke();
      }
    }
    for(let i=0;i<=n;i++){
      const fx=px(i),fy=py(i);
      g.fillStyle='rgba(20,26,12,.28)';
      g.beginPath();g.moveTo(fx-13,fy+5);g.lineTo(fx+2,fy-2);g.lineTo(fx+19,fy+2);g.lineTo(fx+12,fy+9);g.lineTo(fx-6,fy+10);g.closePath();g.fill();
      /* v1027 solid drawn post: the env-atlas crop carried a
         transparent hole and read as a broken post live */
      g.fillStyle='#7a552e';
      g.fillRect(fx-postW1147/2,fy-postH1147,postW1147,postH1147);
      g.fillStyle='#9a6c3a';
      g.fillRect(fx-postW1147/2,fy-postH1147,postW1147*.38,postH1147);
      g.fillStyle='#5d3f20';
      g.fillRect(fx-postW1147/2-2,fy-postH1147-6,postW1147+4,10);
      g.fillStyle='#b0824e';
      g.fillRect(fx-postW1147/2-2,fy-postH1147-6,postW1147+4,4);
    }
    g.restore();
  }
  function fenceCanvas996(part,wideGate1008){
    /* v1010 tight fence runs: the old 920x760 mostly
       transparent canvas was blitted up to three times per
       plot per frame. Same posts/rails/gate/lanterns on the
       same collision line, four cropped pieces instead. */
    const ready=fenceReady996();
    const gate1008=wideGate1008?132:80;
    const name=part===true?'front':part===false?'back':part;
    const key='v1180'+name+((name==='front'||name==='back')&&wideGate1008?'Wide':'')+
      (ready?'|env':'|wood');
    if(fenceCache996[key])return fenceCache996[key];
    if(typeof document==='undefined')return null;
    const c=document.createElement('canvas');
    const dims={front:[840,140],frontCanal:[840,140],
      back:[840,108],backCanal:[840,108],
      sideNorth:[44,500],sideNorthCanal:[44,370],
      sideSouth:[44,310],sideSouthCanal:[44,240]}[name]||
      [840,140]; /* v1028 no transparent fence margins, FPS */
    c.width=dims[0];c.height=dims[1];
    const g=c.getContext('2d');
    if(name==='front'||name==='frontCanal'){
      const fy1020=name==='frontCanal'?170:250;
      g.translate(420,name==='frontCanal'?-50:-124);
      fenceRun996(g,-400,fy1020,-gate1008,fy1020);
      fenceRun996(g,gate1008,fy1020,400,fy1020);
      for(const gx of[-gate1008,gate1008]){
        g.fillStyle='rgba(20,26,12,.30)';
        g.beginPath();g.ellipse(gx+6,fy1020+4,20,7,0,0,7);
        g.fill();
        g.fillStyle='#6e4c28';
        g.fillRect(gx-10,fy1020-104,20,104);
        g.fillStyle='#9a6c3a';
        g.fillRect(gx-10,fy1020-104,7,104);
        g.fillStyle='#5d3f20';
        g.fillRect(gx-14,fy1020-114,28,14);
        let halo1008='rgba(255,214,120,.28)';
        const grad1008=g.createRadialGradient&&
          g.createRadialGradient(gx,fy1020-84,2,gx,fy1020-84,22);
        if(grad1008&&grad1008.addColorStop){
          grad1008.addColorStop(0,'rgba(255,226,160,.45)');
          grad1008.addColorStop(.55,'rgba(255,205,110,.22)');
          grad1008.addColorStop(1,'rgba(255,195,90,0)');
          halo1008=grad1008;
        }
        g.fillStyle=halo1008;g.beginPath();
        g.arc(gx,fy1020-84,22,0,7);g.fill();
        g.fillStyle='rgba(255,214,120,.95)';
        g.beginPath();g.arc(gx,fy1020-84,9,0,7);g.fill();
        g.strokeStyle='rgba(62,40,20,.9)';g.lineWidth=3;
        g.beginPath();g.arc(gx,fy1020-84,12,0,7);g.stroke();
      }
    }else if(name==='back'||name==='backCanal'){
      const by1020=name==='backCanal'?-240:-360;
      g.translate(420,name==='backCanal'?334:454);
      if(wideGate1008){
        fenceRun996(g,-400,by1020,-132,by1020);
        fenceRun996(g,132,by1020,400,by1020);
      }else fenceRun996(g,-400,by1020,400,by1020);
    }else if(name==='sideNorth'||name==='sideNorthCanal'){
      const canal1020=name==='sideNorthCanal';
      g.translate(22,canal1020?330:450);
      fenceRun996(g,0,canal1020?-240:-360,0,40);
    }else{
      const canal1020=name==='sideSouthCanal';
      g.translate(22,50);
      fenceRun996(g,0,40,0,canal1020?170:250);
    }
    fenceCache996[key]=c;return c;
  }
  function drawFence996(q,front,wideGate1008,canalSide1020){
    x.save();x.imageSmoothingEnabled=true;
    x.imageSmoothingQuality=pieceSmoothing1120();
    /* v1007 depth split kept: back + north sides behind the
       hero, south sides + front run in front inside the yard */
    if(front){
      if(Math.abs(hero.x-q.x)<430&&
         hero.y>q.y-360&&hero.y<q.y+250)
        x.globalAlpha=.52; /* v1180 fence and hero both readable */
      for(const sx of[-400,400]){
        const c=fenceCanvas996(canalSide1020==='front'?
          'sideSouthCanal':'sideSouth');
        if(c)x.drawImage(c,q.x+sx-22,q.y-50,44,
          canalSide1020==='front'?240:310);
      }
      const c=fenceCanvas996(canalSide1020==='front'?
        'frontCanal':'front',wideGate1008);
      if(c)x.drawImage(c,q.x-420,
        q.y+(canalSide1020==='front'?50:124),840,140);
    }else{
      const back=fenceCanvas996(canalSide1020==='back'?
        'backCanal':'back',wideGate1008);
      if(back)x.drawImage(back,q.x-420,
        q.y-(canalSide1020==='back'?334:454),840,108);
      for(const sx of[-400,400]){
        const c=fenceCanvas996(canalSide1020==='back'?
          'sideNorthCanal':'sideNorth');
        if(c)x.drawImage(c,q.x+sx-22,
          q.y-(canalSide1020==='back'?330:450),44,
          canalSide1020==='back'?370:500);
      }
    }
    x.restore();
  }
  function stageFrac996(b){
    let delivered=0;
    if(typeof houseStageMats==='function'){
      const mats=houseStageMats(b.type,Math.min(5,b.stage+1));
      const need=mats.reduce((a,m)=>a+m.n,0);
      const got=mats.reduce((a,m)=>a+
        Math.min(m.n,(b.delivered||{})[m.key]||0),0);
      delivered=need?got/need:0;
    }
    if(b.readyAt){
      const total=[60,120,180,300,420][Math.min(4,b.stage)]*
        (1+(Math.max(1,b.type)-1)*.25);
      const remain=Math.max(0,(b.readyAt-Date.now())/1000);
      return .35+.65*Math.max(0,Math.min(1,1-remain/total));
    }
    return delivered*.35;
  }
  function clock996(sec){
    const m=Math.floor(sec/60),s=Math.floor(sec%60);
    return fa(m)+':'+(s<10?'۰':'')+fa(s);
  }
  let occCache997={src:null,len:-1,map:null};
  function plotState996(d,p){
    const srcArr=typeof outsidePlots!=='undefined'?outsidePlots:[];
    if(occCache997.src!==srcArr||
       occCache997.len!==srcArr.length){
      occCache997={src:srcArr,len:srcArr.length,
        map:new Map(srcArr.map(v=>[v.district+','+v.plot,v]))};
    }
    const occ=occCache997.map.get(d+','+p);
    const mine=typeof myPlot==='function'&&myPlot()&&
      myPlot().district===d&&myPlot().plot===p;
    const building=mine&&typeof S!=='undefined'&&S.houseBuild&&
      !S.houseBuild.complete&&S.houseBuild.type;
    const type=building?S.houseBuild.type:
      (mine?myPlot().type:(occ?occ.house_type:0));
    const place=mine&&typeof S!=='undefined'&&S.houseBuild?
      (S.houseBuild.place||0)*28:0;
    return{occ,mine,building,type,place};
  }
  const YARD_SETS1002=[
    ['bush','flower','grass','pebbles'],
    ['flower','grass','bush','lantern'],
    ['stone','pebbles','stump','grass'],
    ['burnt','pebbles','grass','stump'],
    ['flower','barrel','grass','bush'],
    ['pebbles','lantern','bench','flower'],
    ['log','bush','flower','grass'],
    ['pine','stone','lantern','grass'],
    ['flower','bush','grass','pebbles'],
    ['stone','burnt','pebbles','lantern']];
  const yardCache1002=new Map();
  function yardProps1002(d,p,pos,occupied){
    const key=d+','+p+','+(occupied?1:0);
    let out=yardCache1002.get(key);
    if(out)return out;
    out=[];
    const set=YARD_SETS1002[d-1];
    const q4Rows1020=Math.abs(pos.y-(rect996(d).y+CENTERS[3]))<1;
    const rows=q4Rows1020?
      (occupied?[-190,-80,20,120]:[-190,20,120]):
      (occupied?[-252,-126,0,126]:[-252,0,126]);
    const r1020=rect996(d);
    const q4Lane1020=Math.abs(pos.y-(r1020.y+CENTERS[3]))<1;
    const laneSide1020=pos.x-r1020.x<DW/2?1:-1;
    for(const side of[-1,1])rows.forEach((dy,i)=>{
      const type=set[(i+(side>0?2:0)+p)%set.length];
      /* v1020 q4 garden-side yard pieces hug the fence at a
         smaller size, clear of the bridge lane beside house */
      const laneProp1020=q4Lane1020&&side===laneSide1020;
      out.push({type,x:pos.x+side*(laneProp1020?352:318),
        y:pos.y+dy,
        size:laneProp1020?84:
          Math.min(112,PROP_SIZE[type]||84),
        seed:d*7919+p*104729+i*37+(side>0?97:0),
        r:PROP_R[type]||0,district:d});
    });
    yardCache1002.set(key,out);return out;
  }
  function drawYard1002(d,p,q,front){
    const st=plotState996(d,p);
    for(const pr of yardProps1002(d,p,q,st.type>0)){
      if(pr.r===0&&fenceReady996())continue;
      if(front!==(pr.y>=q.y+40))continue;
      drawProp1012(pr); /* v1014 cached yard prop sprite */
    }
  }
  function drawPlot996(d,p,q,layer){
    /* v1007 every plot position is three depth entities like a
       city building: ground (back fence/yard, foundation and
       stage design), body (drawn house stage at its base) and
       front (front fence/yard and gate sign). Hero inside the
       yard/frame or on the foundation stays readable and
       grounded; no whole-plot canvas paints over him. */
    const mode=layer===true?'front':layer===false?'body':
      (layer||'body');
    const st=plotState996(d,p);
    if(mode==='front'){
      drawYard1002(d,p,q,true);
      const q3Fence1020=WATER_DISTRICTS.has(d)&&
        Math.abs(q.y-(rect996(d).y+CENTERS[2]))<1;
      drawFence996(q,true,q3Fence1020,
        q3Fence1020?'front':null);
      if(st.type<=0){
        x.save();
        x.fillStyle='rgba(20,26,12,.28)';
        const signDy1020=q3Fence1020?96:196;
        x.beginPath();x.moveTo(q.x+138,q.y+signDy1020+94);
        x.lineTo(q.x+168,q.y+signDy1020+84);
        x.lineTo(q.x+204,q.y+signDy1020+90);
        x.lineTo(q.x+188,q.y+signDy1020+99);
        x.lineTo(q.x+150,q.y+signDy1020+99);
        x.closePath();x.fill();
        /* v1027 sign clear of the gate path, carved text on
           the board itself: never an empty board live */
        x.fillStyle='#6e4c28';
        x.fillRect(q.x+138,q.y+signDy1020+28,11,62);
        x.fillRect(q.x+192,q.y+signDy1020+28,11,62);
        x.fillStyle='#8a6236';
        x.fillRect(q.x+106,q.y+signDy1020,128,36);
        x.fillStyle='rgba(255,233,168,.35)';
        x.fillRect(q.x+106,q.y+signDy1020,128,7);
        x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;
        x.strokeRect(q.x+106,q.y+signDy1020,128,36);
        x.fillStyle='#ffe9a8';x.textAlign='center';
        x.font='800 19px Vazirmatn,Tahoma';
        x.fillText('قطعه '+plotFa959(d,p)+' خالی',q.x+170,q.y+signDy1020+25);
        x.restore();
        label999(q.x+170,q.y+signDy1020-6,
          '🏡 قطعه '+plotFa959(d,p)+' از ۱۰ — خالی','#fff2c4',18,true);
        const gateY1020=q.y+(q3Fence1020?170:250);
        thresholdRing1109(q.x,gateY1020,54);
      }
      return;
    }
    if(mode==='ground'){
      const q4Fence1020=WATER_DISTRICTS.has(d)&&
        Math.abs(q.y-(rect996(d).y+CENTERS[3]))<1;
      drawFence996(q,false,q4Fence1020,
        q4Fence1020?'back':null);
      drawYard1002(d,p,q,false);
      if(st.type>0){
        const base=q.y+36,cx=q.x+st.place;
        if(st.building){
          const b=S.houseBuild;
          drawHouse996(st.type,cx,base,b.stage,
            stageFrac996(b),'ground');
        }else drawHouse996(st.type,cx,base,null,null,'ground');
      }else{
        /* surveyed empty land: corner flags in the ground layer */
        x.save();
        const flagYs1020=[
          Math.abs(q.y-(rect996(d).y+CENTERS[3]))<1?-210:-300,
          Math.abs(q.y-(rect996(d).y+CENTERS[2]))<1?120:180];
        for(const sx of[-330,330])for(const sy of flagYs1020){
          x.strokeStyle='#5d3f20';x.lineWidth=5;
          x.lineCap='round';
          x.beginPath();x.moveTo(q.x+sx,q.y+sy);
          x.lineTo(q.x+sx,q.y+sy-64);x.stroke();
          x.fillStyle='#ffd75e';x.beginPath();
          x.moveTo(q.x+sx,q.y+sy-64);
          x.lineTo(q.x+sx+34,q.y+sy-52);
          x.lineTo(q.x+sx,q.y+sy-40);x.closePath();x.fill();
        }
        x.restore();
      }
      return;
    }
    if(st.type>0){
      const geo=geom996(st.type),base=q.y+36,cx=q.x+st.place;
      const ex=cx+(geo.entrance-.5)*geo.w;
      if(st.building){
        const b=S.houseBuild;
        /* only the current stage design, from its first moment */
        drawHouse996(st.type,cx,base,b.stage,stageFrac996(b),
          'body');
        if(dist(hero.x,hero.y,q.x,q.y)<560){
          const remain=b.readyAt?
            Math.max(0,Math.ceil((b.readyAt-Date.now())/1000)):0;
          /* v1005 label/progress on the actual drawn stage,
             never floating at final-house height */
          const stageH1005=stageHeight1005(st.type,
            Math.min(5,b.stage+1));
          label999(cx,base-stageH1005-18,'🏗️ '+HOUSE_TYPES[st.type-1]+
            ' — مرحله '+fa(Math.min(5,b.stage+1))+' از ۵'+
            (b.readyAt?(remain>0?' — ⏳ '+clock996(remain):
              ' — ✅ آماده ساخت'):' — مواد مرحله را تحویل بده'),
            '#ffd75e',20,true);
          if(b.readyAt){
            const total=[60,120,180,300,420][Math.min(4,b.stage)]*
              (1+(Math.max(1,st.type)-1)*.25);
            const pct=Math.max(0,Math.min(1,1-remain/total));
            x.save();x.fillStyle='rgba(20,12,0,.78)';
            x.fillRect(cx-92,base-stageH1005+8,184,15);
            x.fillStyle='#ffd75e';
            x.fillRect(cx-89,base-stageH1005+11,178*pct,9);
            x.strokeStyle='rgba(255,233,168,.9)';x.lineWidth=2;
            x.strokeRect(cx-92,base-stageH1005+8,184,15);x.restore();
          }
        }
      }else{
        const drawn=drawHouse996(st.type,cx,base,null,null,
          'body');
        if(drawn&&dist(hero.x,hero.y,q.x,q.y)<520)
          label999(cx,base-geo.h-16,(st.mine?'🏠 خانهٔ تو — ':
            '🏡 '+(st.occ&&st.occ.hero_name?
              st.occ.hero_name+' — ':''))+
            HOUSE_TYPES[st.type-1],'#ffe9a8',20,true);
        if(drawn&&hero.y>base-70)
          thresholdRing1109(ex,base+52,54);
      }
    }
  }
  function selectedNpcs996(){
    const out=[];
    if(typeof npcs!=='undefined'&&Array.isArray(npcs))
      for(const n of npcs)if(n.scene==='outside')out.push(n);
    if(detailApi&&Array.isArray(detailApi.quarters946))
      for(const qq of detailApi.quarters946)
        for(const n of qq.neighbours)out.push(n);
    if(keepersApi&&Array.isArray(keepersApi.keepers))
      for(const n of keepersApi.keepers)out.push(n);
    return out;
  }
  const NPCS996=selectedNpcs996();
  const npcByDistrict997={};
  for(const n of NPCS996){
    const dd=n.district||districtAt996(n.home,n.homeY);
    (npcByDistrict997[dd]=npcByDistrict997[dd]||[]).push(n);
  }
  let npcCache999={key:'',rows:[]};
  function npcNear996(rad){
    /* v1037 key had the frame number, so the near-NPC scan
       rebuilt its pool every frame (FPS); 120ms bucket keeps
       living positions fresh without per-frame rescan */
    const frame999=Math.floor(Date.now()/120);
    const key999=frame999+'|'+rad+'|'+
      Math.floor(hero.x/160)+','+Math.floor(hero.y/160);
    if(npcCache999.key===key999)return npcCache999.rows;
    const out=[];
    /* v997 only districts that can reach the hero: scanning all
       ~250 outside NPCs per solid/near/draw call was FPS cost */
    const pool=[];
    for(const dd of nearDistricts996(hero.x,hero.y,rad+260))
      if(npcByDistrict997[dd])pool.push(...npcByDistrict997[dd]);
    for(const n of pool){
      if(Math.abs(hero.x-n.home)>rad||
         Math.abs(hero.y-n.homeY)>rad)continue;
      if(typeof npcState==='function'){
        const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
      }
      out.push(n);
    }
    npcCache999={key:key999,rows:out};
    return out;
  }
  function builder996(){
    const m=typeof myPlot==='function'?myPlot():null;
    const b=typeof S!=='undefined'?S.houseBuild:null;
    if(!m||!b||b.complete||!b.type)return null; /* v1002 builder waits at the plot through material delivery + timer */
    /* v1038 builder body cached: a fresh object every frame
       reset its living state and cost FPS beside the plot */
    const cacheKey1038=m.district+'|'+m.plot+'|'+b.type+'|'+
      (b.place||0);
    if(builder996._cache1038&&
       builder996._key1038===cacheKey1038)
      return builder996._cache1038;
    const q=plotPos996(m.district,m.plot);
    const side=(b.place||0)>0?-1:1;
    const home=q.x+side*104,homeY=q.y+104;
    if(typeof SETTLE_ROW!=='undefined')
      SETTLE_ROW['داران — سازنده خانه تو']=5;
    const built1038={b:{id:'outside-builder-996',name:'زمین تو',
        npc:'داران — سازنده خانه تو',icon:'🔨',
        acc:'#ffd75e',infoOnly:true,desc:'سازنده'},
      scene:'outside',x:home,y:homeY,home,homeY,
      t:2.1,phase:0,px:home,py:homeY,dir:-side,
      seed:.37,tempo:1.15,range:20};
    builder996._cache1038=built1038;
    builder996._key1038=cacheKey1038;
    return built1038;
  }
  function nearDistricts996(px,py,rad){
    const out=[];
    for(let d=1;d<=10;d++){
      const r=rect996(d);
      if(px+rad>r.x&&px-rad<r.x+r.w&&
         py+rad>r.y&&py-rad<r.y+r.h)out.push(d);
    }
    return out;
  }
  function quartersNear996(d,py,viewH1010){
    const r=rect996(d),out=[];
    const reach1010=viewH1010?
      Math.max(700,viewH1010/2+380):980;
    CENTERS.forEach((cy,i)=>{
      if(Math.abs(py-(r.y+cy))<reach1010)out.push(i+1)});
    return out.length?out:[quarterAt996(r.x+DW/2,py).quarter];
  }
  const envSprite1012=new Map();
  function drawProp1012(pr){
    /* v1012 garden/decor always visible as one cached real
       env-atlas piece with contact shadow at its feet; the
       old per-frame atlas downscale + sway + halo per prop
       was FPS cost and low-FPS culling made gardens vanish */
    const ready=typeof envAtlas!=='undefined'&&
      typeof plateReady==='function'&&plateReady(envAtlas)&&
      typeof ENV_TYPES!=='undefined'&&
      ENV_TYPES[pr.type]!==undefined;
    if(!ready){
      if(typeof drawEnvSpriteAt==='function')
        drawEnvSpriteAt(pr.type,pr.x,pr.y,pr.size,pr.seed);
      return;
    }
    const size=Math.round(pr.size),key=pr.type+'|'+size;
    let spr=envSprite1012.get(key);
    if(!spr){
      const c=document.createElement('canvas');
      c.width=size+24;c.height=size+24;
      const g=c.getContext('2d'),idx=ENV_TYPES[pr.type];
      g.fillStyle='rgba(14,20,8,.055)'; /* v1041 prop contact shadow never a black pit */
      g.beginPath();
      g.moveTo(c.width/2-size*.30,c.height-14);
      g.lineTo(c.width/2+size*.34,c.height-16);
      g.lineTo(c.width/2+size*.42,c.height-6);
      g.lineTo(c.width/2-size*.18,c.height-4);
      g.closePath();g.fill();
      g.imageSmoothingEnabled=true;
      g.imageSmoothingQuality='high';
      /* v1104 root of the standalone black ovals: dest y was
         12-size*.89, so the cached sprite clipped the whole
         body and kept only the root slice at its top plus the
         contact shadow at its base -- trees/stones/lanterns
         read as black oval pits with a brown centre and no
         body above. Atlas feet sit at .945 of the cell, so
         dest y=12+size*.055 puts feet at 12+size in the
         sprite and exactly on pr.y when blitted. */
      g.drawImage(envAtlas,(idx%7)*256,Math.floor(idx/7)*256,
        256,256,12,12+size*.055,size,size);
      spr=c;envSprite1012.set(key,spr);
      if(envSprite1012.size>96)
        envSprite1012.delete(envSprite1012.keys().next().value);
    }
    const alpha1039=x.globalAlpha; /* v1039 no save/restore per prop */
    if(hero.y<pr.y-2&&hero.y>pr.y-size*.95&&
       Math.abs(hero.x-pr.x)<size*.40)x.globalAlpha=.30;
    x.imageSmoothingEnabled=true;
    x.imageSmoothingQuality='low'; /* v1021 exact-size cached sprite */
    x.drawImage(spr,pr.x-spr.width/2,pr.y-spr.height+12);
    x.globalAlpha=alpha1039;
  }
  function propEnt1004(pr){
    if(!pr.ent1004)pr.ent1004={x:pr.x,y:pr.y,
      b1020:[pr.x-pr.size/2,pr.y-pr.size,
        pr.x+pr.size/2,pr.y+12],
      prop1020:pr,
      f:()=>drawProp1012(pr)};
    return pr.ent1004;
  }
  function entities996(cam){
    const vx0=cam.x-cam.viewW/2-90,vx1=cam.x+cam.viewW/2+90;
    const vy0=cam.y-cam.viewH/2-170,vy1=cam.y+cam.viewH/2+90;
    /* v1020 the static list is cached by 256px camera cell, so
       it is built for the whole cell (cell centre + one cell of
       margin) and bounds-culled against the real frame below.
       Building it for the exact frame omitted bridges and
       buildings entering the view inside one cell, and drew
       off-frame pieces the cell had kept. */
    const cellX1020=Math.floor(cam.x/256)*256+128;
    const cellY1020=Math.floor(cam.y/256)*256+128;
    const bvx0=cellX1020-cam.viewW/2-346;
    const bvx1=cellX1020+cam.viewW/2+346;
    const bvy0=cellY1020-cam.viewH/2-426;
    const bvy1=cellY1020+cam.viewH/2+346;
    const inView=(px,py,w,h,down)=>px+(w||340)/2>bvx0&&
      px-(w||340)/2<bvx1&&py+(down||0)>bvy0&&
      py-(h||360)<bvy1;
    /* v1038 entity list double-buffered like the merge list:
       a fresh array + dynamic closures every frame cost FPS
       at the north gate/bridges; static cache keeps its slice */
    if(!entities996._ents1038)entities996._ents1038=[[],[]];
    entities996._entsFlip1038=
      entities996._entsFlip1038?0:1;
    const ents=entities996._ents1038[
      entities996._entsFlip1038];
    ents.length=0;
    const low1008=typeof perfScale!=='undefined'&&perfScale<.62;
    /* v1009 static entity list cached by camera cell: rebuilding
       hundreds of closures/objects every frame was an FPS cost;
       hero/NPC/cat/remote stay dynamic below, labels/rings in
       the cached closures still read the live hero at draw */
    const staticKey1009=Math.floor(cam.x/256)+','+
      Math.floor(cam.y/256)+'|'+cam.viewW+'x'+cam.viewH+'|'+
      (low1008?1:0)+'|'+occSig999();
    const staticHit1009=entities996._static1009&&
      entities996._staticKey1009===staticKey1009;
    /* v1042 static list merged in place below: copying every
       static entity into ents, then into merged, then culling
       was three passes over hundreds of pieces per frame */
    const staticSrc1042=staticHit1009?entities996._static1009:null;
    const buildTarget1042=staticHit1009?null:
      (entities996._staticBuild1042||
       (entities996._staticBuild1042=[]));
    if(buildTarget1042)buildTarget1042.length=0;
    const push=(px,py,f,w,h,down)=>{
      if(inView(px,py,w,h,down))buildTarget1042.push({x:px,y:py,f,
        b1020:[px-(w||340)/2,py-(h||360),
          px+(w||340)/2,py+(down||0)]})};
    const pushProp=pr=>{
      if(pr.r===0&&fenceReady996())return;
      /* v1021 soft cover baked in ground chunk, not an entity */
      if(low1008){
        /* cell-expanded build margin; exact low-FPS cull is
           reapplied against the live hero in the frame filter */
        const pd1008=Math.hypot(hero.x-pr.x,hero.y-pr.y);
        if(pd1008>1300)return;
        if(pd1008>1176&&['flower','grass','pebbles']
          .includes(pr.type))return;
      }
      if(inView(pr.x,pr.y,pr.size,pr.size))
        buildTarget1042.push(propEnt1004(pr))};
    if(!staticHit1009){
    for(const d of nearDistricts996(cellX1020,cellY1020,
      Math.max(cam.viewW,cam.viewH)/2+816)){
      const r=rect996(d);
      const e=entrance996(d);
      for(const p of entranceProps996(d))pushProp(p);
      push(e.x,e.y+56,()=>{
        thresholdRing1109(e.x,e.y+56,54);
        if(dist(hero.x,hero.y,e.x,e.y)<520)
          label999(e.x,e.y-190,'🏡 منطقه خانه '+fa(d)+' — '+
            DISTRICTS[d-1][0]+' — ۱۰ زمین فعال','#ffe9a8',22,true);
      },360,260);
      const plaza=plaza996(d);
      for(const p of plazaProps996(d))pushProp(p);
      push(plaza.x,plaza.y+40,()=>{
        if(dist(hero.x,hero.y,plaza.x,plaza.y)<560)
          label999(plaza.x,plaza.y-190,'⛲ میدان '+
            DISTRICTS[d-1][0],'#ffe9a8',23,true);
      },520,300);
      if(WATER_DISTRICTS.has(d)){
        const cy=r.y+CANAL_Y;
        for(const bx of BRIDGES1011){
          const px=r.x+bx,bg1022=bridgeGeom1011(bx),
            len=bg1022.len,kind1022=bg1022.kind;
          /* v1019 deck ground under the crossing hero; every
             rail span is a depth entity at its south post base,
             so north spans stay behind and south spans stand
             in front, exactly like city fence runs */
          push(px,cy-len/2,
            ()=>drawBridge996(px,cy,len,d,'deck',kind1022),
            320,len+90,len);
          for(const seg1019 of bridgeSegments1019(len)){
            const layer1019='rail'+seg1019.index;
            push(px,cy+seg1019.y1,
              ()=>drawBridge996(px,cy,len,d,layer1019,kind1022),
              320,len+90,70);
          }
        }
      }
      for(const q of quartersNear996(d,cellY1020,cam.viewH+512)){
        const qe=quarterEntrance996(d,q);
        for(const p of props996(d,q))pushProp(p);
        push(qe.x,qe.y+56,()=>{
          thresholdRing1109(qe.x,qe.y+56,54);
          if(dist(hero.x,hero.y,qe.x,qe.y)<480)
            label999(qe.x,qe.y-208,'🏡 محله '+fa(q)+' — '+
              (quartersApi&&quartersApi.names?
                quartersApi.names[d-1][q-1]:'')+
              ' — ۲ زمین فعال','#ffe9a8',22,true);
        },560,300);
        const a=hall996(d,q);
        push(a.x,a.baseY-118,()=>{
          drawHouse996(a.type,a.x,a.baseY,null,null,'ground');
        },a.w,a.h,118);
        push(a.x,a.baseY,()=>{
          const drawn=drawHouse996(a.type,a.x,a.baseY,null,
            null,'body');
          if(drawn&&hero.y>a.ring.y-190)
            thresholdRing1109(a.ring.x,a.ring.y,54);
          if(drawn&&dist(hero.x,hero.y,a.x,a.baseY)<560)
            label999(a.x,a.baseY-a.h-16,'🏛️ '+a.name,
              '#ffe9a8',21,true);
        },a.w,a.h);
        /* v1000 no ready decorative houses */
        if(typeof canonicalPlots959==='function')
          for(const p of canonicalPlots959(d)){
            const pos=plotPos996(d,p);
            if(Math.abs(pos.y-(r.y+CENTERS[q-1]))>1)continue;
            push(pos.x,pos.y-360,
              ()=>drawPlot996(d,p,pos,'ground'),860,760,610);
            push(pos.x,pos.y+40,
              ()=>drawPlot996(d,p,pos,'body'),860,760);
            push(pos.x,pos.y+(q===3?170:250),
              ()=>drawPlot996(d,p,pos,'front'),860,260);
          }
      }
    }
    const TX=W/2-800,TY=H-1080,WX=W/2+820,WY=H-1080;
    push(TX-30,TY-118,()=>{
      drawHouse996(13,TX-30,TY,null,null,'ground');
    },340,680,118);
    push(TX-30,TY,()=>{
      const drawn=drawHouse996(13,TX-30,TY,null,null,'body');
      if(drawn&&hero.y>TY-190)
        thresholdRing1109(TX-34,TY+14,76);
      if(drawn&&dist(hero.x,hero.y,TX,TY)<560)
        label999(TX-30,TY-geom996(13).h-20,'🗼 برج تغییر شغل و ارتقا',
          '#ffd75e',24,true);
    },340,680);
    push(WX,WY-118,()=>{
      drawHouse996(14,WX,WY,null,null,'ground');
    },560,520,118);
    push(WX,WY,()=>{
      const geo=geom996(14);
      const drawn=drawHouse996(14,WX,WY,null,null,'body');
      const ex=WX+(geo.entrance-.5)*geo.w;
      if(drawn&&hero.y>WY-190)
        thresholdRing1109(ex,WY+47,58);
      if(drawn&&dist(hero.x,hero.y,WX,WY)<560)
        label999(WX,WY-geo.h-18,'🪚 کارگاه نجار و معمار بیرون شهر',
          '#ffd75e',23,true);
    },560,520);
    /* v1122 signal braziers of the watchtower district: stone bowl
       on a real footing, living flame, exact solid footprint;
       flanking hall/tower/workshop entrances, paths stay open */
    const flame1124=(t,seed)=>{/* v1124 live v1123 flames read
       static identical orange cones: time reached draw (T
       advances real dt) but amplitude was too small to see at
       soft zoom and every tongue shared one phase. Height now
       swings ~38..76, lean +-15, each tongue own phase, glow
       radius/alpha breathe wide; caller feeds wall-clock
       seconds so flame lives even if sim dt is capped. */
      const a=Math.sin(t*9.1+seed)*.52+Math.sin(t*17.3+seed*1.7)*.30+
        Math.sin(t*4.7+seed*.6)*.18;
      const b=Math.sin(t*13.7+seed*2.3)*.6+Math.sin(t*6.1+seed)*.4;
      return{lean:a*30,lean2:b*22, /* v1126 swing past any screenshot alias */ /* v1125 live v1124 flame still read static: swing widened past screenshot scale */
        height:44+Math.abs(a)*48+Math.sin(t*15+seed*2.1)*10,
        height2:30+Math.abs(b)*26,
        core:22+Math.abs(Math.sin(t*11+seed*3.1))*30,
        glow:.38+Math.abs(a)*.34,glowR:84+Math.abs(a)*56,
        alpha:.82+Math.abs(b)*.18};};
    const braziers1122=[[W/2-300,H-1108],[W/2+300,H-1108],
      [TX-270,TY-28],[TX+250,TY-28],[WX-270,WY-28],[WX+270,WY-28]];
    for(const bp1122 of braziers1122)
      push(bp1122[0],bp1122[1],()=>{
        const bx=bp1122[0],by=bp1122[1];
        const fl1122=Date.now()/1000; /* v1124 wall clock: never frozen by sim cap/throttle */
        const fl3=flame1124(fl1122,bx*.013+by*.004);
        x.save();
        /* v1124 live translucent light trapezoids under braziers:
           hard polygon shadow/pedestal + clipped glow read as a
           trapezoid slab. Ground light is now a radial soft
           pool (ellipse gradient to zero), contact shadow a
           radial dark pool, pedestal irregular stacked stones. */
        x.save();x.translate(bx,by+14);x.scale(1,.36);
        const pool1124=x.createRadialGradient?
          x.createRadialGradient(0,0,4,0,0,fl3.glowR*1.25):null;
        if(pool1124){pool1124.addColorStop(0,
          'rgba(255,186,92,'+(fl3.glow*.85)+')');
          pool1124.addColorStop(.55,'rgba(255,170,80,'+
            (fl3.glow*.38)+')');
          pool1124.addColorStop(1,'rgba(255,170,80,0)');
          x.fillStyle=pool1124;x.beginPath();
          x.arc(0,0,fl3.glowR*1.25,0,7);x.fill();}
        const dark1124=x.createRadialGradient?
          x.createRadialGradient(0,0,2,0,0,68):null;
        if(dark1124){dark1124.addColorStop(0,'rgba(12,18,7,.30)'); /* v1125 defined dark oval softened */
          dark1124.addColorStop(.6,'rgba(12,18,7,.14)');
          dark1124.addColorStop(1,'rgba(12,18,7,0)');
          x.fillStyle=dark1124;x.beginPath();
          x.arc(0,0,68,0,7);x.fill();}
        x.restore();
        /* v1126 live v1125 flat trapezoid bowl on truncated-cone
           pedestal: three stacked slabs still silhouetted as a
           trapezoid. Tripod iron legs + irregular ground stones,
           no straight-sided solid anywhere. */
        x.strokeStyle='#3a2c1c';x.lineWidth=6;x.lineCap='round';
        for(const lx1126 of[-24,0,24]){
          x.beginPath();x.moveTo(bx+lx1126*.55,by-18);
          x.lineTo(bx+lx1126,by+16);x.stroke();}
        for(let si1126=0;si1126<8;si1126++){
          const sa1126=si1126/8*Math.PI*2+((bx*3)%10)*.06;
          const sx1126=bx+Math.cos(sa1126)*(30+(si1126%3)*5);
          const sy1126=by+13+Math.sin(sa1126)*6;
          x.fillStyle=['#6b5a40','#77644a','#5d4c34'][si1126%3];
          x.beginPath();
          x.moveTo(sx1126-11,sy1126+3);
          x.lineTo(sx1126-5,sy1126-6-(si1126%4));
          x.lineTo(sx1126+7,sy1126-5);
          x.lineTo(sx1126+12,sy1126+3);
          x.lineTo(sx1126+2,sy1126+7);
          x.closePath();x.fill();}
        /* v1125 live v1124 hard brown trapezoid pedestal: the
           bowl was a straight trapezoid path. Irregular rim
           stones now, no straight trapezoid anywhere. */
        for(let bi1125=0;bi1125<7;bi1125++){
          const ba1125=bi1125/7*Math.PI*2+((bx*7)%10)*.05;
          const brx1125=Math.cos(ba1125)*27,bry1125=Math.sin(ba1125)*7;
          x.fillStyle=['#5d4c34','#6b5a40','#4c3d28'][bi1125%3];
          x.beginPath();
          x.moveTo(bx+brx1125-10,by-20+bry1125+4);
          x.lineTo(bx+brx1125-4,by-27+bry1125);
          x.lineTo(bx+brx1125+7,by-26+bry1125+2);
          x.lineTo(bx+brx1125+10,by-19+bry1125+5);
          x.lineTo(bx+brx1125,by-15+bry1125+5);
          x.closePath();x.fill();}
        x.fillStyle='rgba(40,26,14,.9)';
        x.beginPath();x.ellipse(bx,by-23,24,6,0,0,7);x.fill();
        const glow1122=x.createRadialGradient?
          x.createRadialGradient(bx,by-44,4,bx,by-44,fl3.glowR):null;
        if(glow1122){glow1122.addColorStop(0,
          'rgba(255,190,90,'+fl3.glow+')');
          glow1122.addColorStop(.6,'rgba(255,170,80,'+
            (fl3.glow*.45)+')');
          glow1122.addColorStop(1,'rgba(255,190,90,0)');
          x.fillStyle=glow1122;x.beginPath();
          x.arc(bx,by-44,fl3.glowR,0,7);x.fill();}
        /* three tongues, own phase/height/lean each */
        x.globalAlpha=fl3.alpha;
        x.fillStyle='rgba(255,132,34,.92)';
        x.beginPath();x.moveTo(bx-16,by-26);
        x.quadraticCurveTo(bx-14+fl3.lean*.5,by-26-fl3.height*.55,
          bx+fl3.lean,by-26-fl3.height);
        x.quadraticCurveTo(bx+14+fl3.lean*.5,by-26-fl3.height*.5,
          bx+16,by-26);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,170,60,.88)';
        x.beginPath();x.moveTo(bx+3,by-26);
        x.quadraticCurveTo(bx+17-fl3.lean2*.6,by-42,
          bx+19-fl3.lean2,by-26-fl3.height2);
        x.quadraticCurveTo(bx+12,by-40,bx+13,by-26);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,224,140,.96)';
        x.beginPath();x.moveTo(bx-8,by-26);
        x.quadraticCurveTo(bx-6-fl3.lean2*.4,by-42,
          bx-fl3.lean2*.7,by-26-fl3.core);
        x.quadraticCurveTo(bx+7-fl3.lean2*.4,by-40,bx+8,by-26);
        x.closePath();x.fill();
        x.globalAlpha=1;
        /* embers rise and fade, deterministic per brazier */
        x.fillStyle='rgba(255,205,120,.95)';
        for(let ei=0;ei<6;ei++){
          const ph=((fl1122*.7+ei*.19+bx*.0007)%1+1)%1;
          x.globalAlpha=.9*(1-ph);
          x.beginPath();
          x.arc(bx+Math.sin(ph*11+ei*2.4)*13+fl3.lean*ph,
            by-34-ph*104,5.6-ph*3,0,7);x.fill();} /* v1126 embers readable at play zoom */
        x.globalAlpha=1;
        x.restore();
        if(dist(hero.x,hero.y,bx,by)<300)
          label999(bx,by-104,'🔥 آتش نشانهٔ نگهبانان','#ffd75e',18,true);
      },190,190);
    /* watch notice board beside the q4 hall, carved text, solid posts */
    push(W/2+560,H-1060,()=>{/* v1123 board south of the lookout
       stone/fence props that occluded its lower text live v1122,
       bigger board, whole text readable */
      const bx=W/2+560,by=H-1060;
      x.save();
      x.fillStyle='rgba(20,26,12,.30)';
      x.beginPath();x.moveTo(bx-52,by+66);x.lineTo(bx+48,by+62);
      x.lineTo(bx+66,by+80);x.lineTo(bx-34,by+84);
      x.closePath();x.fill();
      x.fillStyle='#6e4c28';
      x.fillRect(bx-56,by-6,11,78);x.fillRect(bx+45,by-6,11,78);
      x.fillStyle='#8a6236';x.fillRect(bx-76,by-86,152,86);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;
      x.strokeRect(bx-76,by-86,152,86);
      x.fillStyle='#ffe9a8';x.textAlign='center';
      x.font='800 19px Vazirmatn,Tahoma';
      x.fillText('نگهبانی برج',bx,by-56);
      x.font='700 14px Vazirmatn,Tahoma';
      x.fillText('آتش نشانه همیشه روشن',bx,by-32);
      x.fillText('گشت شبانه از تالار',bx,by-12);
      x.restore();
    },220,190);
    /* v1137 region 1 (forest & lake) deep identity, north bank
       of its canal between plot bridge x650 and garden bridge
       x1370, shrine grove toward the avenue: every piece a
       separate depth entity with foundation/contact shadow and
       exact collision below; existing approved wood/stone
       language composed, no pasted picture, no extra button */
    const lakeT1137=()=>Date.now()/1000;
    /* secret stepping-stone path: dock sign -> shrine grove */
    push(1320,2162,()=>{
      x.save();
      for(let i=0;i<13;i++){
        const t=i/12,sx=1046+t*528,
          sy=2148+Math.sin(t*Math.PI)*-34+t*8;
        x.fillStyle='rgba(20,26,12,.26)';
        x.beginPath();x.ellipse(sx+4,sy+9,30,9,0,0,7);x.fill();
        x.fillStyle=['#8a7a5c','#97835f','#7d6c50'][i%3];
        x.beginPath();
        x.moveTo(sx-28,sy+4);x.lineTo(sx-16,sy-8);
        x.lineTo(sx+10,sy-10);x.lineTo(sx+29,sy+2);
        x.lineTo(sx+14,sy+9);x.lineTo(sx-14,sy+9);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,244,200,.20)';
        x.beginPath();x.ellipse(sx-4,sy-3,15,4,-.2,0,7);x.fill();
      }
      x.restore();
    },760,150,30);
    /* herb beds: irregular soil, herb sprigs, sparse flowers */
    for(const hb of[[760,2026],[1246,2066]])
      push(hb[0],hb[1]+26,()=>{
        const hx=hb[0],hy=hb[1];x.save();
        x.fillStyle='rgba(20,26,12,.24)';
        x.beginPath();x.ellipse(hx+5,hy+30,96,20,0,0,7);x.fill();
        x.fillStyle='#5d4630';x.beginPath();
        x.moveTo(hx-92,hy+16);x.quadraticCurveTo(hx-70,hy-26,hx-18,hy-20);
        x.quadraticCurveTo(hx+34,hy-34,hx+78,hy-8);
        x.quadraticCurveTo(hx+98,hy+18,hx+40,hy+28);
        x.quadraticCurveTo(hx-30,hy+36,hx-92,hy+16);
        x.closePath();x.fill();
        x.strokeStyle='#7a5c3a';x.lineWidth=3;
        for(const ry of[-8,6,19]){x.beginPath();
          x.moveTo(hx-74,hy+ry);x.quadraticCurveTo(hx,hy+ry-9,hx+74,hy+ry);
          x.stroke();}
        for(let i=0;i<26;i++){
          const px=hx-72+(i%9)*18+((i*37)%7)-3,
            py=hy-14+Math.floor(i/9)*17;
          x.strokeStyle=i%3?'#3f7a34':'#57a047';x.lineWidth=3;
          x.lineCap='round';
          for(const lean of[-6,0,6]){x.beginPath();
            x.moveTo(px,py+6);
            x.quadraticCurveTo(px+lean*.5,py-6,px+lean,py-15);
            x.stroke();}
          if(i%5===0){x.fillStyle='#e8b7d8';x.beginPath();
            x.arc(px,py-17,4,0,7);x.fill();}
        }
        x.restore();
        if(dist(hero.x,hero.y,hx,hy)<300)
          label999(hx,hy-58,'🌿 باغچهٔ گیاه دریاچه','#c8f0b0',17,true);
      },230,120,40);
    /* reed clusters on the shore, living sway */
    for(const rd of[[786,2252],[866,2262],[1186,2262],[1272,2250]])
      push(rd[0],rd[1],()=>{
        const rx=rd[0],ry=rd[1],t=lakeT1137();x.save();
        x.fillStyle='rgba(16,34,28,.30)';
        x.beginPath();x.ellipse(rx,ry+8,44,10,0,0,7);x.fill();
        for(let i=0;i<11;i++){
          const px=rx-34+i*7,hh=54+((i*29)%34),
            sway=Math.sin(t*1.7+i*1.3+rx*.01)*7;
          x.strokeStyle=i%3?'#3c7a3e':'#5da24e';x.lineWidth=4;
          x.lineCap='round';x.beginPath();x.moveTo(px,ry+8);
          x.quadraticCurveTo(px+sway*.4,ry-hh*.55,px+sway,ry-hh);
          x.stroke();
          if(i%3===1){x.fillStyle='#6e4c28';x.beginPath();
            x.ellipse(px+sway,ry-hh-6,4,11,sway*.02,0,7);x.fill();}
        }
        x.restore();
      },120,140,16);
    /* dock deck under the hero, posts into the water */
    push(1000,2158,()=>{
      x.save();
      x.fillStyle='rgba(10,26,30,.34)';
      x.beginPath();x.ellipse(1006,2338,86,26,0,0,7);x.fill();
      for(let i=0;i<9;i++){
        const py=2166+i*23;
        x.fillStyle=i%2?'#8a6236':'#7a552e';
        x.fillRect(954,py,92,19);
        x.strokeStyle='rgba(43,30,16,.55)';x.lineWidth=2;
        x.strokeRect(954,py,92,19);
        x.fillStyle='rgba(255,230,180,.16)';
        x.fillRect(958,py+3,84,4);
      }
      x.fillStyle='#5d4022';
      x.fillRect(948,2160,10,212);x.fillRect(1042,2160,10,212);
      x.restore();
    },170,300,220);
    /* dock south posts + rope + lantern, depth in front */
    push(1000,2374,()=>{
      x.save();
      for(const px of[954,1046]){
        x.fillStyle='#4c341e';x.fillRect(px-7,2286,14,88);
        x.fillStyle='#6e4c28';x.beginPath();
        x.ellipse(px,2286,11,6,0,0,7);x.fill();
        x.strokeStyle='rgba(220,240,235,.5)';x.lineWidth=2;
        x.beginPath();x.ellipse(px,2372,20,6,0,0,7);x.stroke();
      }
      x.strokeStyle='#c9a86a';x.lineWidth=4;x.lineCap='round';
      x.beginPath();x.moveTo(954,2306);
      x.quadraticCurveTo(1000,2332,1046,2306);x.stroke();
      const t=lakeT1137(),gl=.5+Math.sin(t*3.1)*.14;
      x.fillStyle='rgba(255,196,96,'+gl+')';
      x.beginPath();x.arc(1046,2262,30,0,7);x.fill();
      x.fillStyle='#3a2c1c';x.fillRect(1038,2242,16,26);
      x.fillStyle='#ffd98a';x.fillRect(1041,2246,10,18);
      x.restore();
      if(dist(hero.x,hero.y,1000,2280)<340)
        label999(1000,2196,'🎣 اسکلهٔ جنگل و دریاچه','#bfe8ff',18,true);
    },170,190,10);
    /* moored boat beside the dock, hull solid where drawn */
    push(1162,2368,()=>{
      const t=lakeT1137(),bob=Math.sin(t*1.4)*3;x.save();
      x.fillStyle='rgba(10,26,30,.36)';
      x.beginPath();x.ellipse(1166,2372,104,26,0,0,7);x.fill();
      x.strokeStyle='rgba(220,240,235,.45)';x.lineWidth=2;
      x.beginPath();x.ellipse(1162,2368,112+Math.sin(t*2)*5,30,0,0,7);
      x.stroke();
      x.fillStyle='#6e4c28';x.beginPath();
      x.moveTo(1072,2336+bob);x.quadraticCurveTo(1162,2388+bob,1254,2336+bob);
      x.quadraticCurveTo(1162,2358+bob,1072,2336+bob);
      x.closePath();x.fill();
      x.fillStyle='#8a6236';x.beginPath();
      x.moveTo(1086,2338+bob);x.quadraticCurveTo(1162,2372+bob,1240,2338+bob);
      x.quadraticCurveTo(1162,2352+bob,1086,2338+bob);
      x.closePath();x.fill();
      x.fillStyle='#a87c44';
      x.fillRect(1118,2344+bob,90,10);x.fillRect(1136,2358+bob,54,8);
      x.strokeStyle='#c9a86a';x.lineWidth=3;
      x.beginPath();x.moveTo(1080,2338+bob);
      x.quadraticCurveTo(1030,2320,1008,2308);x.stroke();
      x.restore();
    },250,110,16);
    /* fishing notice at the dock head, carved text, solid posts */
    push(1000,2126,()=>{
      const bx=1000,by=2126;x.save();
      x.fillStyle='rgba(20,26,12,.30)';
      x.beginPath();x.moveTo(bx-50,by+4);x.lineTo(bx+46,by);
      x.lineTo(bx+62,by+16);x.lineTo(bx-34,by+20);
      x.closePath();x.fill();
      x.fillStyle='#6e4c28';
      x.fillRect(bx-54,by-58,11,72);x.fillRect(bx+43,by-58,11,72);
      x.fillStyle='#8a6236';x.fillRect(bx-74,by-128,148,78);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;
      x.strokeRect(bx-74,by-128,148,78);
      x.fillStyle='#e8f6ff';x.textAlign='center';
      x.font='800 18px Vazirmatn,Tahoma';
      x.fillText('اسکلهٔ دریاچه',bx,by-98);
      x.font='700 14px Vazirmatn,Tahoma';
      x.fillText('ماهیگیری سپیده‌دم',bx,by-74);
      x.fillText('نیلوفر را نکنید',bx,by-56);
      x.restore();
    },210,190,24);
    /* forest shrine: stone foundation, pillars, crystal */
    push(1640,2124,()=>{
      const sx=1640,sy=2124,t=lakeT1137();x.save();
      x.fillStyle='rgba(20,26,12,.32)';
      x.beginPath();x.moveTo(sx-104,sy+2);x.lineTo(sx+96,sy-4);
      x.lineTo(sx+122,sy+22);x.lineTo(sx-78,sy+28);
      x.closePath();x.fill();
      x.fillStyle='#77644a';x.beginPath();
      x.moveTo(sx-96,sy+8);x.lineTo(sx-72,sy-16);
      x.lineTo(sx+72,sy-16);x.lineTo(sx+96,sy+8);
      x.lineTo(sx+60,sy+22);x.lineTo(sx-60,sy+22);
      x.closePath();x.fill();
      x.strokeStyle='rgba(43,30,16,.5)';x.lineWidth=2;
      for(const gx of[-48,0,48]){x.beginPath();
        x.moveTo(sx+gx,sy-14);x.lineTo(sx+gx*.8,sy+20);x.stroke();}
      for(const px of[sx-58,sx+58]){
        x.fillStyle='#8a7a5c';x.fillRect(px-13,sy-118,26,104);
        x.fillStyle='#6b5a40';x.fillRect(px-17,sy-128,34,14);
        x.fillRect(px-17,sy-22,34,12);
        x.fillStyle='rgba(255,244,200,.18)';
        x.fillRect(px-9,sy-114,6,92);
      }
      x.fillStyle='#77644a';x.beginPath();
      x.moveTo(sx-88,sy-128);x.lineTo(sx,sy-162);
      x.lineTo(sx+88,sy-128);x.lineTo(sx+72,sy-116);
      x.lineTo(sx-72,sy-116);x.closePath();x.fill();
      const gl=.45+Math.sin(t*2.2)*.16;
      x.fillStyle='rgba(150,230,200,'+gl+')';
      x.beginPath();x.arc(sx,sy-72,44,0,7);x.fill();
      x.fillStyle='#9fe8c8';x.beginPath();
      x.moveTo(sx,sy-112);x.lineTo(sx+17,sy-72);
      x.lineTo(sx,sy-38);x.lineTo(sx-17,sy-72);
      x.closePath();x.fill();
      x.fillStyle='#d8fff0';x.beginPath();
      x.moveTo(sx,sy-112);x.lineTo(sx+8,sy-72);
      x.lineTo(sx,sy-38);x.closePath();x.fill();
      for(const px of[sx-34,sx+34]){
        x.fillStyle='#5d4c34';x.beginPath();
        x.ellipse(px,sy-8,17,7,0,0,7);x.fill();
        x.fillStyle='#e8b7d8';x.beginPath();
        x.arc(px-5,sy-13,4,0,7);x.arc(px+6,sy-12,3,0,7);x.fill();
      }
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<340)
        label999(sx,sy-184,'🌲 زیارتگاه جنگل','#c8f0d8',18,true);
    },260,240,34);
    /* fireflies over the grove and herb beds, living light */
    push(1400,2190,()=>{
      const t=lakeT1137();x.save();
      for(let i=0;i<22;i++){
        const cx=820+(i*173)%980,cy=2010+(i*97)%190,
          px=cx+Math.sin(t*.9+i*2.7)*34,
          py=cy+Math.cos(t*1.3+i*1.9)*20,
          a=.35+.55*Math.abs(Math.sin(t*2.4+i*3.1));
        x.fillStyle='rgba(255,240,160,'+(a*.35)+')';
        x.beginPath();x.arc(px,py,9,0,7);x.fill();
        x.fillStyle='rgba(255,248,190,'+a+')';
        x.beginPath();x.arc(px,py,3,0,7);x.fill();
      }
      x.restore();
    },1100,320,30);

    /* v1138 region 2 (waterfall & garden) deep identity, north
       bank of its canal between plot bridge local x650 and
       garden bridge x1370, gazebo garden toward the avenue:
       every piece a separate depth entity with foundation/
       contact shadow and exact collision below; existing
       approved wood/stone language composed, no pasted
       picture, no extra button. District offset x4096. */
    const fallsT1138=()=>Date.now()/1000;
    /* secret stepping-stone path: falls notice -> gazebo */
    push(5416,2162,()=>{
      x.save();
      for(let i=0;i<13;i++){
        const t=i/12,sx=5142+t*528,
          sy=2148+Math.sin(t*Math.PI)*-34+t*8;
        x.fillStyle='rgba(20,26,12,.26)';
        x.beginPath();x.ellipse(sx+4,sy+9,30,9,0,0,7);x.fill();
        x.fillStyle=['#8a7a5c','#97835f','#7d6c50'][i%3];
        x.beginPath();
        x.moveTo(sx-28,sy+4);x.lineTo(sx-16,sy-8);
        x.lineTo(sx+10,sy-10);x.lineTo(sx+29,sy+2);
        x.lineTo(sx+14,sy+9);x.lineTo(sx-14,sy+9);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,244,200,.20)';
        x.beginPath();x.ellipse(sx-4,sy-3,15,4,-.2,0,7);x.fill();
      }
      x.restore();
    },760,150,30);
    /* flower terraces: stepped soil rows, ordered bloom bands */
    for(const hb of[[4856,2026],[5342,2066]])
      push(hb[0],hb[1]+26,()=>{
        const hx=hb[0],hy=hb[1];x.save();
        x.fillStyle='rgba(20,26,12,.24)';
        x.beginPath();x.ellipse(hx+5,hy+34,100,20,0,0,7);x.fill();
        for(let rI=0;rI<3;rI++){
          const ry=hy-22+rI*20,rw=176-rI*22;
          x.fillStyle=['#6b4e32','#5d4630','#513c28'][rI];
          x.beginPath();
          x.moveTo(hx-rw/2,ry+14);x.quadraticCurveTo(hx,ry-8,hx+rw/2,ry+14);
          x.lineTo(hx+rw/2-14,ry+24);x.quadraticCurveTo(hx,ry+34,hx-rw/2+14,ry+24);
          x.closePath();x.fill();
          x.fillStyle='rgba(255,240,200,.14)';
          x.beginPath();x.ellipse(hx,ry+6,rw/2-16,5,0,0,7);x.fill();
        }
        const cols=['#e86a8a','#f2c14e','#b48ae8','#f6f0e0'];
        for(let i=0;i<36;i++){
          const row=Math.floor(i/12),px=hx-70+(i%12)*13+((i*29)%5)-2,
            py=hy-16+row*20;
          x.strokeStyle='#3f7a34';x.lineWidth=3;x.lineCap='round';
          x.beginPath();x.moveTo(px,py+8);
          x.quadraticCurveTo(px+2,py,px,py-8);x.stroke();
          x.fillStyle=cols[(i+row)%4];
          for(let p=0;p<5;p++){const a=p*Math.PI*2/5;
            x.beginPath();x.arc(px+Math.cos(a)*4,py-11+Math.sin(a)*4,3.4,0,7);x.fill();}
          x.fillStyle='#fff3b0';x.beginPath();x.arc(px,py-11,2.6,0,7);x.fill();
        }
        x.restore();
        if(dist(hero.x,hero.y,hx,hy)<300)
          label999(hx,hy-64,'🌸 تراس گل آبشار','#ffd8e8',17,true);
      },240,130,40);
    /* waterfall cliff: rock shoulders, living falling water,
       foam pool, drifting mist, faint rainbow in the spray */
    push(5096,2240,()=>{
      const fx=5096,t=fallsT1138();x.save();
      x.fillStyle='rgba(10,26,30,.34)';
      x.beginPath();x.ellipse(fx+6,2352,120,28,0,0,7);x.fill();
      for(const sd of[-1,1]){
        x.fillStyle=sd<0?'#6e5c44':'#7d6a4e';x.beginPath();
        x.moveTo(fx+sd*44,2330);x.lineTo(fx+sd*58,2140);
        x.lineTo(fx+sd*96,2064);x.lineTo(fx+sd*100,2108);
        x.lineTo(fx+sd*92,2240);x.lineTo(fx+sd*84,2330);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,244,200,.16)';x.beginPath();
        x.moveTo(fx+sd*58,2140);x.lineTo(fx+sd*96,2064);
        x.lineTo(fx+sd*112,2096);x.lineTo(fx+sd*72,2180);
        x.closePath();x.fill();
        x.strokeStyle='rgba(43,30,16,.45)';x.lineWidth=3;
        for(let i=0;i<3;i++){x.beginPath();
          x.moveTo(fx+sd*(66+i*22),2160+i*44);
          x.lineTo(fx+sd*(104+i*10),2200+i*44);x.stroke();}
        x.fillStyle='#4c7a3c';
        for(let i=0;i<5;i++){x.beginPath();
          x.ellipse(fx+sd*(64+i*7),2078+((i*37)%40),17,9,sd*.4,0,7);x.fill();}
      }
      const grad=x.createLinearGradient(0,2076,0,2336);
      grad.addColorStop(0,'rgba(220,246,255,.95)');
      grad.addColorStop(.7,'rgba(150,216,246,.88)');
      grad.addColorStop(1,'rgba(240,252,255,.96)');
      x.fillStyle=grad;x.beginPath();
      x.moveTo(fx-40,2076);x.lineTo(fx+40,2076);
      x.lineTo(fx+50,2336);x.lineTo(fx-50,2336);
      x.closePath();x.fill();
      x.lineCap='round';
      for(let i=0;i<14;i++){
        const lx=fx-38+i*6+Math.sin(t*2+i)*2,
          off=((t*260+i*67)%240);
        x.strokeStyle='rgba(255,255,255,'+(.35+.4*Math.abs(Math.sin(t*3+i)))+')';
        x.lineWidth=3.4;x.beginPath();
        x.moveTo(lx,2084+off);x.lineTo(lx+Math.sin(i)*3,2124+off);
        x.stroke();
      }
      x.fillStyle='rgba(255,255,255,.92)';
      for(let i=0;i<9;i++){
        const px=fx-56+i*14+Math.sin(t*4+i*2.1)*5,
          py=2338+Math.cos(t*3.2+i*1.7)*5;
        x.beginPath();x.ellipse(px,py,17,8,0,0,7);x.fill();
      }
      for(let i=0;i<6;i++){
        const px=fx-70+i*28+Math.sin(t*.8+i*2.4)*16,
          py=2296-((t*22+i*31)%70),a=.16+.12*Math.sin(t*1.6+i);
        x.fillStyle='rgba(240,250,255,'+Math.max(.05,a)+')';
        x.beginPath();x.ellipse(px,py,30,13,0,0,7);x.fill();
      }
      const rb=['rgba(240,110,110,.20)','rgba(246,190,90,.20)',
        'rgba(250,240,140,.20)','rgba(140,220,150,.20)',
        'rgba(130,180,246,.20)'];
      x.lineWidth=7;
      for(let i=0;i<5;i++){x.strokeStyle=rb[i];x.beginPath();
        x.arc(fx,2330,150-i*8,Math.PI*1.08,Math.PI*1.72);x.stroke();}
      x.restore();
    },340,360,60);
    /* viewing deck over the pool edge, posts into the water */
    push(5096,2158,()=>{
      x.save();
      for(let i=0;i<7;i++){
        const py=2166+i*23;
        x.fillStyle=i%2?'#8a6236':'#7a552e';
        x.fillRect(5050,py,92,19);
        x.strokeStyle='rgba(43,30,16,.55)';x.lineWidth=2;
        x.strokeRect(5050,py,92,19);
        x.fillStyle='rgba(255,230,180,.16)';
        x.fillRect(5054,py+3,84,4);
      }
      x.fillStyle='#5d4022';
      x.fillRect(5044,2160,10,168);x.fillRect(5138,2160,10,168);
      x.restore();
    },170,240,220);
    push(5096,2330,()=>{
      x.save();
      for(const px of[5050,5142]){
        x.fillStyle='#4c341e';x.fillRect(px-7,2246,14,84);
        x.fillStyle='#6e4c28';x.beginPath();
        x.ellipse(px,2246,11,6,0,0,7);x.fill();
        x.strokeStyle='rgba(220,240,235,.5)';x.lineWidth=2;
        x.beginPath();x.ellipse(px,2328,20,6,0,0,7);x.stroke();
      }
      x.strokeStyle='#c9a86a';x.lineWidth=4;x.lineCap='round';
      x.beginPath();x.moveTo(5050,2266);
      x.quadraticCurveTo(5096,2292,5142,2266);x.stroke();
      const t=fallsT1138(),gl=.5+Math.sin(t*3.1)*.14;
      x.fillStyle='rgba(255,196,96,'+gl+')';
      x.beginPath();x.arc(5142,2222,30,0,7);x.fill();
      x.fillStyle='#3a2c1c';x.fillRect(5134,2202,16,26);
      x.fillStyle='#ffd98a';x.fillRect(5137,2206,10,18);
      x.restore();
      if(dist(hero.x,hero.y,5096,2240)<360)
        label999(5096,2036,'🌊 آبشار و باغ','#c8ecff',18,true);
    },170,190,10);
    /* falls notice at the deck head, carved text, solid posts */
    push(5096,2126,()=>{
      const bx=5096,by=2126;x.save();
      x.fillStyle='rgba(20,26,12,.30)';
      x.beginPath();x.moveTo(bx-50,by+4);x.lineTo(bx+46,by);
      x.lineTo(bx+62,by+16);x.lineTo(bx-34,by+20);
      x.closePath();x.fill();
      x.fillStyle='#6e4c28';
      x.fillRect(bx-54,by-58,11,72);x.fillRect(bx+43,by-58,11,72);
      x.fillStyle='#8a6236';x.fillRect(bx-74,by-128,148,78);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;
      x.strokeRect(bx-74,by-128,148,78);
      x.fillStyle='#e8f6ff';x.textAlign='center';
      x.font='800 18px Vazirmatn,Tahoma';
      x.fillText('آبشار باغ',bx,by-98);
      x.font='700 14px Vazirmatn,Tahoma';
      x.fillText('سکوی تماشای مه',bx,by-74);
      x.fillText('گل‌ها را نکنید',bx,by-56);
      x.restore();
    },210,190,24);
    /* garden gazebo: stone foundation, turned posts, petal roof,
       bench and hanging lanterns, solid base where drawn */
    push(5736,2124,()=>{
      const sx=5736,sy=2124,t=fallsT1138();x.save();
      x.fillStyle='rgba(20,26,12,.32)';
      x.beginPath();x.moveTo(sx-110,sy+2);x.lineTo(sx+102,sy-4);
      x.lineTo(sx+128,sy+22);x.lineTo(sx-84,sy+28);
      x.closePath();x.fill();
      x.fillStyle='#8a7a5c';x.beginPath();
      x.moveTo(sx-100,sy+8);x.lineTo(sx-76,sy-16);
      x.lineTo(sx+76,sy-16);x.lineTo(sx+100,sy+8);
      x.lineTo(sx+62,sy+22);x.lineTo(sx-62,sy+22);
      x.closePath();x.fill();
      x.strokeStyle='rgba(43,30,16,.5)';x.lineWidth=2;
      for(const gx of[-50,0,50]){x.beginPath();
        x.moveTo(sx+gx,sy-14);x.lineTo(sx+gx*.8,sy+20);x.stroke();}
      for(const px of[sx-64,sx-22,sx+22,sx+64]){
        x.fillStyle='#7a552e';x.fillRect(px-7,sy-112,14,100);
        x.fillStyle='#5d4022';x.fillRect(px-11,sy-120,22,11);
        x.fillRect(px-11,sy-22,22,11);
        x.fillStyle='rgba(255,230,180,.20)';
        x.fillRect(px-4,sy-108,4,84);
      }
      x.strokeStyle='#6e4c28';x.lineWidth=6;x.lineCap='round';
      x.beginPath();x.moveTo(sx-64,sy-64);x.lineTo(sx+64,sy-64);x.stroke();
      x.fillStyle='#8a6236';x.fillRect(sx-44,sy-44,88,12);
      x.fillRect(sx-44,sy-58,88,9);
      x.fillStyle='#5d4022';
      x.fillRect(sx-38,sy-32,10,20);x.fillRect(sx+28,sy-32,10,20);
      x.fillStyle='#a84e5e';x.beginPath();
      x.moveTo(sx-104,sy-118);x.quadraticCurveTo(sx,sy-196,sx+104,sy-118);
      x.quadraticCurveTo(sx,sy-136,sx-104,sy-118);
      x.closePath();x.fill();
      x.fillStyle='#c25e70';x.beginPath();
      x.moveTo(sx-72,sy-134);x.quadraticCurveTo(sx,sy-196,sx+72,sy-134);
      x.quadraticCurveTo(sx,sy-148,sx-72,sy-134);
      x.closePath();x.fill();
      x.strokeStyle='rgba(80,26,36,.55)';x.lineWidth=3;
      for(const gx of[-64,-32,0,32,64]){x.beginPath();
        x.moveTo(sx+gx,sy-124);
        x.quadraticCurveTo(sx+gx*.55,sy-162,sx,sy-190);x.stroke();}
      x.fillStyle='#e8b7d8';x.beginPath();
      x.arc(sx,sy-194,9,0,7);x.fill();
      for(const px of[sx-44,sx+44]){
        const sway=Math.sin(t*1.9+px)*4;
        x.strokeStyle='#3a2c1c';x.lineWidth=2;x.beginPath();
        x.moveTo(px,sy-124);x.lineTo(px+sway,sy-102);x.stroke();
        x.fillStyle='rgba(255,196,96,.5)';x.beginPath();
        x.arc(px+sway,sy-92,20,0,7);x.fill();
        x.fillStyle='#ffd98a';x.fillRect(px+sway-6,sy-102,12,18);
        x.strokeStyle='#3a2c1c';x.strokeRect(px+sway-6,sy-102,12,18);
      }
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<340)
        label999(sx,sy-222,'🌸 آلاچیق باغ آبشار','#ffd8e8',18,true);
    },280,270,34);
    /* butterflies over the terraces and gazebo garden */
    push(5496,2190,()=>{
      const t=fallsT1138();x.save();
      const cols=['#f2a0c0','#a0c8f2','#f6d878','#c0a0e8'];
      for(let i=0;i<16;i++){
        const cx=4920+(i*173)%980,cy=2010+(i*97)%190,
          px=cx+Math.sin(t*.9+i*2.7)*38,
          py=cy+Math.cos(t*1.7+i*1.9)*22,
          flap=Math.abs(Math.sin(t*11+i*2.3))*7+2;
        x.fillStyle=cols[i%4];
        x.beginPath();x.ellipse(px-flap,py,8,5,-.6,0,7);x.fill();
        x.beginPath();x.ellipse(px+flap,py,8,5,.6,0,7);x.fill();
        x.fillStyle='#3a2c1c';x.beginPath();
        x.ellipse(px,py,2.4,6,0,0,7);x.fill();
      }
      x.restore();
    },1100,320,30);

    /* v1151 region 3 (hill & mine) deep identity, north bank:
       mine mouth in the hill, ore-cart rail, forge chimney with
       living smoke, ore veins, sign; separate depth entities,
       foundation/contact/exact collision, existing interact */
    const mineT1151=()=>Date.now()/1000;
    /* cart rail: sleepers + twin rails, sign -> mine mouth */
    push(9512,2162,()=>{x.save();
      x.strokeStyle='#5a4632';x.lineWidth=7;x.lineCap='round';
      for(let i=0;i<15;i++){const px=9220+i*42;x.beginPath();x.moveTo(px,2146);x.lineTo(px,2186);x.stroke();}
      x.strokeStyle='#8a8f96';x.lineWidth=4;
      for(const ry of[2156,2176]){x.beginPath();x.moveTo(9200,ry);x.lineTo(9820,ry);x.stroke();}
      x.restore();},700,90,24);
    /* ore cart on the rail, solid where drawn */
    push(9460,2166,()=>{x.save();
      x.fillStyle='rgba(20,16,10,.32)';x.beginPath();x.ellipse(9464,2196,62,13,0,0,7);x.fill();
      x.fillStyle='#4c3a26';x.beginPath();x.moveTo(9412,2136);x.lineTo(9508,2136);x.lineTo(9494,2182);x.lineTo(9426,2182);x.closePath();x.fill();
      x.strokeStyle='#2e2114';x.lineWidth=3;x.stroke();
      for(let i=0;i<7;i++){x.fillStyle=['#7a7f86','#9aa0a8','#6b5a44'][i%3];x.beginPath();x.arc(9432+i*13,2132-((i*17)%12),11,0,7);x.fill();}
      x.fillStyle='#ffd75e';x.beginPath();x.arc(9468,2122,5,0,7);x.fill();
      for(const wx of[9436,9484]){x.fillStyle='#2e2114';x.beginPath();x.arc(wx,2190,13,0,7);x.fill();x.fillStyle='#8a8f96';x.beginPath();x.arc(wx,2190,5,0,7);x.fill();}
      x.restore();
      if(dist(hero.x,hero.y,9460,2166)<300)label999(9460,2086,'⛏️ واگن سنگ معدن','#ffe9a8',17,true);
    },170,130,30);
    /* mine sign, carved text, solid posts */
    push(9192,2126,()=>{const bx=9192,by=2126;x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(bx,by+16,58,12,0,0,7);x.fill();
      x.fillStyle='#6e4c28';x.fillRect(bx-54,by-58,11,72);x.fillRect(bx+43,by-58,11,72);
      x.fillStyle='#8a6236';x.fillRect(bx-74,by-128,148,78);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;x.strokeRect(bx-74,by-128,148,78);
      x.fillStyle='#ffe9a8';x.textAlign='center';x.font='800 18px Vazirmatn,Tahoma';
      x.fillText('معدن تپه',bx,by-98);x.font='700 14px Vazirmatn,Tahoma';
      x.fillText('کلاه ایمنی بپوش',bx,by-74);x.fillText('واگن را هل نده',bx,by-56);
      x.restore();},210,190,24);
    /* hill + mine mouth: rock face, timber frame, dark tunnel, lanterns */
    push(9832,2124,()=>{const sx=9832,sy=2124,t=mineT1151();x.save();
      x.fillStyle='rgba(20,16,10,.34)';x.beginPath();x.moveTo(sx-150,sy+4);x.lineTo(sx+140,sy-4);x.lineTo(sx+172,sy+26);x.lineTo(sx-118,sy+32);x.closePath();x.fill();
      x.fillStyle='#6b5a44';x.beginPath();x.moveTo(sx-158,sy+16);x.quadraticCurveTo(sx-120,sy-150,sx-30,sy-188);x.quadraticCurveTo(sx+80,sy-200,sx+138,sy-96);x.quadraticCurveTo(sx+162,sy-30,sx+150,sy+16);x.closePath();x.fill();
      x.fillStyle='#7d6a50';x.beginPath();x.moveTo(sx-158,sy+16);x.quadraticCurveTo(sx-120,sy-150,sx-30,sy-188);x.quadraticCurveTo(sx-70,sy-90,sx-60,sy+16);x.closePath();x.fill();
      for(let i=0;i<9;i++){const px=sx-126+i*30,py=sy-40-((i*53)%110);x.fillStyle=i%2?'#8a7a5c':'#5d4c34';x.beginPath();x.moveTo(px-14,py+8);x.lineTo(px,py-10);x.lineTo(px+15,py+6);x.closePath();x.fill();}
      x.fillStyle='#171008';x.beginPath();x.moveTo(sx-52,sy+14);x.lineTo(sx-52,sy-72);x.quadraticCurveTo(sx,sy-118,sx+52,sy-72);x.lineTo(sx+52,sy+14);x.closePath();x.fill();
      x.strokeStyle='#6e4c28';x.lineWidth=13;x.lineCap='round';
      x.beginPath();x.moveTo(sx-58,sy+14);x.lineTo(sx-58,sy-76);x.moveTo(sx+58,sy+14);x.lineTo(sx+58,sy-76);x.stroke();
      x.lineWidth=15;x.beginPath();x.moveTo(sx-72,sy-82);x.lineTo(sx+72,sy-82);x.stroke();
      for(const px of[sx-84,sx+84]){const gl=.5+Math.sin(t*3.4+px)*.14;
        x.fillStyle='rgba(255,196,96,'+gl+')';x.beginPath();x.arc(px,sy-58,28,0,7);x.fill();
        x.fillStyle='#3a2c1c';x.fillRect(px-8,sy-78,16,26);x.fillStyle='#ffd98a';x.fillRect(px-5,sy-74,10,18);}
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<360)label999(sx,sy-228,'⛏️ دهانهٔ معدن تپه','#ffe9a8',18,true);
    },380,280,40);
    /* forge chimney beside avenue, living smoke + ember glow */
    push(10036,2096,()=>{const sx=10036,sy=2096,t=mineT1151();x.save();
      x.fillStyle='rgba(20,16,10,.32)';x.beginPath();x.ellipse(sx,sy+18,74,16,0,0,7);x.fill();
      x.fillStyle='#77644a';x.fillRect(sx-52,sy-96,104,112);
      x.fillStyle='#8a7a5c';x.fillRect(sx-52,sy-96,104,16);
      x.fillStyle='#5d4c34';x.fillRect(sx-20,sy-168,40,78);
      x.fillStyle='#77644a';x.fillRect(sx-28,sy-180,56,16);
      const gl=.55+Math.sin(t*4.2)*.18;
      x.fillStyle='rgba(255,132,34,'+gl+')';x.beginPath();x.ellipse(sx,sy-34,30,20,0,0,7);x.fill();
      x.fillStyle='rgba(255,214,140,.95)';x.beginPath();x.ellipse(sx,sy-36,16,11,0,0,7);x.fill();
      for(let i=0;i<7;i++){const ph=((t*.16+i/7)%1),px=sx+Math.sin(ph*7+i)*22+ph*36,py=sy-186-ph*130;
        x.fillStyle='rgba(210,205,198,'+(.34*(1-ph))+')';x.beginPath();x.arc(px,py,13+ph*26,0,7);x.fill();}
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<320)label999(sx,sy-216,'🔥 کورهٔ ذوب معدن','#ffd0a0',17,true);
    },220,360,36);
    /* ore veins + crystal clusters on the hill foot */
    for(const ov of[[9620,2052],[10096,2206],[9340,2036]])
      push(ov[0],ov[1],()=>{const px=ov[0],py=ov[1],t=mineT1151();x.save();
        x.fillStyle='rgba(20,16,10,.28)';x.beginPath();x.ellipse(px,py+16,52,12,0,0,7);x.fill();
        x.fillStyle='#6b5a44';x.beginPath();x.moveTo(px-48,py+14);x.lineTo(px-24,py-30);x.lineTo(px+18,py-40);x.lineTo(px+50,py+12);x.closePath();x.fill();
        const gl=.6+Math.sin(t*2.6+px)*.25;
        for(let i=0;i<5;i++){x.fillStyle='rgba(255,215,94,'+gl+')';x.beginPath();x.arc(px-26+i*14,py-8-((i*23)%22),4.5,0,7);x.fill();}
        x.fillStyle='#9fe8c8';x.beginPath();x.moveTo(px+30,py-52);x.lineTo(px+40,py-22);x.lineTo(px+22,py-20);x.closePath();x.fill();
        x.restore();},140,110,20);

    /* v1152 region 4 (ruins & cave) deep identity, north bank:
       broken arch + fallen columns, cave mouth with stalactites
       and glowing crystals, rubble, living torches and bats,
       sign; separate depth entities, foundation/contact/exact
       collision, existing interact, no extra button */
    const ruinsT1152=()=>Date.now()/1000;
    /* cracked stone path: sign -> cave mouth, walkable */
    push(13608,2162,()=>{x.save();
      for(let i=0;i<14;i++){const px=13296+i*46,py=2166+((i*29)%13)-6;
        x.fillStyle=i%2?'#8a7a5c':'#77644a';x.beginPath();
        x.ellipse(px,py,24,11,(i%3-1)*.18,0,7);x.fill();
        x.strokeStyle='rgba(43,30,16,.45)';x.lineWidth=2;x.stroke();}
      x.restore();},700,90,24);
    /* fallen column drums + rubble beside the path, solid */
    for(const rb of[[13556,2096],[13836,2218],[14196,2206]])
      push(rb[0],rb[1],()=>{const px=rb[0],py=rb[1];x.save();
        x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(px,py+18,66,14,0,0,7);x.fill();
        x.fillStyle='#9a8a6c';x.beginPath();x.ellipse(px-26,py,30,20,0,0,7);x.fill();
        x.fillStyle='#77644a';x.beginPath();x.ellipse(px-26,py,19,12,0,0,7);x.fill();
        x.fillStyle='#8a7a5c';x.fillRect(px+2,py-16,52,30);
        x.strokeStyle='rgba(43,30,16,.5)';x.lineWidth=2;
        for(const gx of[14,28,42]){x.beginPath();x.moveTo(px+gx,py-16);x.lineTo(px+gx,py+14);x.stroke();}
        x.fillStyle='#5d7a3c';x.beginPath();x.ellipse(px+18,py-18,26,8,0,0,7);x.fill();
        x.restore();},180,110,24);
    /* ruins sign, carved text, solid posts */
    push(13288,2126,()=>{const bx=13288,by=2126;x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(bx,by+16,58,12,0,0,7);x.fill();
      x.fillStyle='#6e4c28';x.fillRect(bx-54,by-58,11,72);x.fillRect(bx+43,by-58,11,72);
      x.fillStyle='#8a6236';x.fillRect(bx-74,by-128,148,78);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;x.strokeRect(bx-74,by-128,148,78);
      x.fillStyle='#ffe9a8';x.textAlign='center';x.font='800 18px Vazirmatn,Tahoma';
      x.fillText('خرابه و غار',bx,by-98);x.font='700 14px Vazirmatn,Tahoma';
      x.fillText('مشعل بردار',bx,by-74);x.fillText('به خفاش‌ها دست نزن',bx,by-56);
      x.restore();},210,190,24);
    /* broken arch: two standing columns, cracked lintel, moss */
    push(13684,2088,()=>{const sx=13684,sy=2088;x.save();
      x.fillStyle='rgba(20,16,10,.32)';x.beginPath();x.ellipse(sx,sy+22,150,20,0,0,7);x.fill();
      x.fillStyle='#8a7a5c';x.fillRect(sx-132,sy+2,264,22);
      x.fillStyle='#77644a';x.fillRect(sx-132,sy+2,264,7);
      for(const px of[sx-96,sx+96]){
        x.fillStyle='#9a8a6c';x.fillRect(px-24,sy-168,48,172);
        x.fillStyle='#77644a';x.fillRect(px-30,sy-182,60,16);x.fillRect(px-30,sy-14,60,16);
        x.strokeStyle='rgba(43,30,16,.45)';x.lineWidth=2;
        for(const gx of[-12,0,12]){x.beginPath();x.moveTo(px+gx,sy-166);x.lineTo(px+gx,sy-16);x.stroke();}
        x.fillStyle='#5d7a3c';x.beginPath();x.ellipse(px-14,sy-60,16,30,.3,0,7);x.fill();}
      x.fillStyle='#9a8a6c';x.beginPath();
      x.moveTo(sx-126,sy-182);x.lineTo(sx+30,sy-182);x.lineTo(sx+6,sy-148);x.lineTo(sx-126,sy-148);
      x.closePath();x.fill();
      x.strokeStyle='rgba(43,30,16,.6)';x.lineWidth=3;x.beginPath();
      x.moveTo(sx-40,sy-182);x.lineTo(sx-24,sy-160);x.lineTo(sx-44,sy-148);x.stroke();
      x.fillStyle='#8a7a5c';x.fillRect(sx+52,sy-196,74,30);
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<360)label999(sx,sy-236,'🏛️ طاق شکستهٔ خرابه','#ffe9a8',18,true);
    },380,300,40);
    /* cave mouth in the rock face: stalactites, crystal glow,
       living torches either side */
    push(13988,2124,()=>{const sx=13988,sy=2124,t=ruinsT1152();x.save();
      x.fillStyle='rgba(20,16,10,.34)';x.beginPath();x.moveTo(sx-150,sy+4);x.lineTo(sx+140,sy-4);x.lineTo(sx+172,sy+26);x.lineTo(sx-118,sy+32);x.closePath();x.fill();
      x.fillStyle='#5d4c34';x.beginPath();x.moveTo(sx-158,sy+16);x.quadraticCurveTo(sx-124,sy-156,sx-26,sy-192);x.quadraticCurveTo(sx+84,sy-202,sx+140,sy-92);x.quadraticCurveTo(sx+164,sy-28,sx+150,sy+16);x.closePath();x.fill();
      x.fillStyle='#6b5a44';x.beginPath();x.moveTo(sx-158,sy+16);x.quadraticCurveTo(sx-124,sy-156,sx-26,sy-192);x.quadraticCurveTo(sx-66,sy-92,sx-58,sy+16);x.closePath();x.fill();
      x.fillStyle='#5d7a3c';for(let i=0;i<6;i++){x.beginPath();x.ellipse(sx-110+i*42,sy-120-((i*37)%56),26,10,0,0,7);x.fill();}
      x.fillStyle='#0d0a14';x.beginPath();x.moveTo(sx-56,sy+14);x.lineTo(sx-56,sy-66);x.quadraticCurveTo(sx,sy-124,sx+56,sy-66);x.lineTo(sx+56,sy+14);x.closePath();x.fill();
      x.fillStyle='#3a3448';for(let i=0;i<5;i++){const px=sx-40+i*20;x.beginPath();x.moveTo(px-8,sy-88-((i*13)%18));x.lineTo(px+8,sy-88-((i*13)%18));x.lineTo(px,sy-52-((i*17)%22));x.closePath();x.fill();}
      const gl=.55+Math.sin(t*2.8)*.22;
      for(const cp of[[-34,-16],[30,-26],[6,-6]]){
        x.fillStyle='rgba(150,220,255,'+gl+')';x.beginPath();
        x.moveTo(sx+cp[0],sy+cp[1]-26);x.lineTo(sx+cp[0]+10,sy+cp[1]+12);x.lineTo(sx+cp[0]-10,sy+cp[1]+12);x.closePath();x.fill();}
      for(const px of[sx-88,sx+88]){const fl=.5+Math.sin(t*5.2+px)*.16;
        x.fillStyle='#4c3a26';x.fillRect(px-5,sy-64,10,78);
        x.fillStyle='rgba(255,150,50,'+fl+')';x.beginPath();x.ellipse(px,sy-84,15,24,0,0,7);x.fill();
        x.fillStyle='rgba(255,224,150,.95)';x.beginPath();x.ellipse(px,sy-80,7,13,0,0,7);x.fill();}
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<360)label999(sx,sy-232,'🕳️ دهانهٔ غار خرابه','#cfe8ff',18,true);
    },380,300,40);
    /* bats circling the cave mouth, living */
    push(13988,1960,()=>{const t=ruinsT1152();x.save();
      x.fillStyle='#241c30';
      for(let i=0;i<7;i++){const a=t*.55+i*.9,px=13988+Math.cos(a)*(120+i*16),
          py=1960+Math.sin(a*1.7+i)*34,flap=Math.abs(Math.sin(t*13+i*2.1))*9+3;
        x.beginPath();x.moveTo(px-flap-8,py-4);x.quadraticCurveTo(px-flap,py+4,px,py);
        x.quadraticCurveTo(px+flap,py+4,px+flap+8,py-4);
        x.quadraticCurveTo(px+flap*.4,py-8,px,py-3);
        x.quadraticCurveTo(px-flap*.4,py-8,px-flap-8,py-4);x.fill();}
      x.restore();},560,180,36);

    /* v1153 region 5 (plain & farm) deep identity, north bank:
       windmill with living rotating blades, swaying wheat rows,
       scarecrow, hay bales, irrigation trough, sign; separate
       depth entities, foundation/contact/exact collision,
       existing interact, no extra button */
    const farmT1153=()=>Date.now()/1000;
    /* wheat field: soil rows + swaying golden stalks, walkable */
    push(17704,2166,()=>{const t=farmT1153();x.save();
      x.fillStyle='rgba(122,92,52,.55)';x.beginPath();
      x.ellipse(17704,2172,330,86,0,0,7);x.fill();
      for(let r=0;r<5;r++){const ry=2118+r*27;
        x.strokeStyle='rgba(90,64,34,.6)';x.lineWidth=5;x.beginPath();
        x.moveTo(17406,ry+16);x.quadraticCurveTo(17704,ry+30,18002,ry+16);x.stroke();
        for(let i=0;i<34;i++){const px=17420+i*17+((r*7)%9),
            sway=Math.sin(t*1.8+px*.02+r)*5;
          x.strokeStyle=i%3?'#d8a83c':'#eac258';x.lineWidth=3;x.lineCap='round';
          x.beginPath();x.moveTo(px,ry+14);
          x.quadraticCurveTo(px+sway*.4,ry-14,px+sway,ry-30);x.stroke();
          x.fillStyle='#f2d078';x.beginPath();
          x.ellipse(px+sway,ry-34,4,9,sway*.04,0,7);x.fill();}}
      x.restore();},760,240,24);
    /* hay bales on the plain, solid where drawn */
    for(const hb of[[17452,2044],[17956,2264],[18292,2206]])
      push(hb[0],hb[1],()=>{const px=hb[0],py=hb[1];x.save();
        x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(px,py+26,58,13,0,0,7);x.fill();
        x.fillStyle='#dcb04a';x.beginPath();x.ellipse(px,py,52,34,0,0,7);x.fill();
        x.strokeStyle='#b8892e';x.lineWidth=3;
        for(const rr of[38,26,14]){x.beginPath();x.ellipse(px,py,rr,rr*.64,0,0,7);x.stroke();}
        x.strokeStyle='rgba(90,64,34,.55)';x.lineWidth=4;
        x.beginPath();x.moveTo(px-40,py-22);x.lineTo(px-40,py+22);
        x.moveTo(px+40,py-22);x.lineTo(px+40,py+22);x.stroke();
        x.restore();},160,120,24);
    /* farm sign, carved text, solid posts */
    push(17384,2126,()=>{const bx=17384,by=2126;x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(bx,by+16,58,12,0,0,7);x.fill();
      x.fillStyle='#6e4c28';x.fillRect(bx-54,by-58,11,72);x.fillRect(bx+43,by-58,11,72);
      x.fillStyle='#8a6236';x.fillRect(bx-74,by-128,148,78);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;x.strokeRect(bx-74,by-128,148,78);
      x.fillStyle='#ffe9a8';x.textAlign='center';x.font='800 18px Vazirmatn,Tahoma';
      x.fillText('دشت و مزرعه',bx,by-98);x.font='700 14px Vazirmatn,Tahoma';
      x.fillText('گندم را لگد نکن',bx,by-74);x.fillText('آسیاب در باد می‌چرخد',bx,by-56);
      x.restore();},210,190,24);
    /* scarecrow in the wheat, arms sway, solid post */
    push(17636,2096,()=>{const sx=17636,sy=2096,t=farmT1153(),
        sway=Math.sin(t*1.6)*4;x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(sx,sy+16,44,11,0,0,7);x.fill();
      x.fillStyle='#6e4c28';x.fillRect(sx-5,sy-108,10,124);
      x.strokeStyle='#6e4c28';x.lineWidth=8;x.lineCap='round';
      x.beginPath();x.moveTo(sx-58,sy-84+sway);x.lineTo(sx+58,sy-84-sway);x.stroke();
      x.fillStyle='#7a8a4a';x.beginPath();
      x.moveTo(sx-30,sy-96);x.lineTo(sx+30,sy-96);x.lineTo(sx+24,sy-30);x.lineTo(sx-24,sy-30);
      x.closePath();x.fill();
      x.fillStyle='#a84e3c';x.fillRect(sx-30,sy-96,60,12);
      x.fillStyle='#e8c888';x.beginPath();x.arc(sx,sy-118,19,0,7);x.fill();
      x.fillStyle='#3a2c1c';x.beginPath();x.arc(sx-6,sy-120,2.6,0,7);x.arc(sx+6,sy-120,2.6,0,7);x.fill();
      x.strokeStyle='#3a2c1c';x.lineWidth=2;x.beginPath();x.arc(sx,sy-112,7,.3,2.8);x.stroke();
      x.fillStyle='#d8a83c';x.beginPath();x.ellipse(sx,sy-134,34,8,0,0,7);x.fill();
      x.fillRect(sx-16,sy-156,32,24);
      x.strokeStyle='#eac258';x.lineWidth=3;
      for(const px of[sx-58,sx+58])for(let i=0;i<4;i++){x.beginPath();
        x.moveTo(px,sy-84+(px<sx?sway:-sway));
        x.lineTo(px+(i-1.5)*6,sy-62+(px<sx?sway:-sway));x.stroke();}
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<320)label999(sx,sy-186,'🌾 مترسک گندمزار','#ffe9a8',17,true);
    },200,240,30);
    /* windmill: stone tower, thatch cap, living rotating blades,
       foundation + contact shadow, door step open */
    push(18132,2104,()=>{const sx=18132,sy=2104,t=farmT1153();x.save();
      x.fillStyle='rgba(20,16,10,.34)';x.beginPath();x.ellipse(sx,sy+24,110,20,0,0,7);x.fill();
      x.fillStyle='#8a7a5c';x.beginPath();
      x.moveTo(sx-84,sy+20);x.lineTo(sx-52,sy-196);x.lineTo(sx+52,sy-196);x.lineTo(sx+84,sy+20);
      x.closePath();x.fill();
      x.fillStyle='#77644a';x.beginPath();
      x.moveTo(sx-84,sy+20);x.lineTo(sx-52,sy-196);x.lineTo(sx-16,sy-196);x.lineTo(sx-30,sy+20);
      x.closePath();x.fill();
      x.strokeStyle='rgba(43,30,16,.4)';x.lineWidth=2;
      for(let i=0;i<6;i++){const py=sy-160+i*32,ww=58+i*5;
        x.beginPath();x.moveTo(sx-ww,py);x.lineTo(sx+ww,py);x.stroke();}
      x.fillStyle='#5d4022';x.beginPath();
      x.moveTo(sx-26,sy+20);x.lineTo(sx-26,sy-52);x.quadraticCurveTo(sx,sy-76,sx+26,sy-52);
      x.lineTo(sx+26,sy+20);x.closePath();x.fill();
      x.fillStyle='rgba(255,196,96,.9)';x.fillRect(sx-13,sy-140,26,32);
      x.strokeStyle='#5d4022';x.lineWidth=3;x.strokeRect(sx-13,sy-140,26,32);
      x.beginPath();x.moveTo(sx,sy-140);x.lineTo(sx,sy-108);x.stroke();
      x.fillStyle='#a8743c';x.beginPath();
      x.moveTo(sx-70,sy-192);x.quadraticCurveTo(sx,sy-268,sx+70,sy-192);
      x.quadraticCurveTo(sx,sy-212,sx-70,sy-192);x.closePath();x.fill();
      const a=t*.45;
      x.save();x.translate(sx,sy-226);x.rotate(a);
      for(let i=0;i<4;i++){x.rotate(Math.PI/2);
        x.fillStyle='#e8dcc0';x.beginPath();
        x.moveTo(0,0);x.lineTo(16,-118);x.lineTo(52,-118);x.lineTo(30,0);
        x.closePath();x.fill();
        x.strokeStyle='#6e4c28';x.lineWidth=4;x.stroke();
        x.beginPath();x.moveTo(0,0);x.lineTo(30,-118);x.stroke();}
      x.restore();
      x.fillStyle='#5d4022';x.beginPath();x.arc(sx,sy-226,13,0,7);x.fill();
      x.fillStyle='#ffd75e';x.beginPath();x.arc(sx,sy-226,5,0,7);x.fill();
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<380)label999(sx,sy-372,'🌬️ آسیاب بادی دشت','#ffe9a8',18,true);
    },360,470,40);
    /* irrigation trough with living water shimmer, solid */
    push(18336,2072,()=>{const sx=18336,sy=2072,t=farmT1153();x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(sx,sy+20,86,15,0,0,7);x.fill();
      x.fillStyle='#6e4c28';x.fillRect(sx-78,sy-22,156,40);
      x.fillStyle='#8a6236';x.fillRect(sx-78,sy-22,156,10);
      x.fillStyle='#2e7fc0';x.fillRect(sx-68,sy-16,136,20);
      x.strokeStyle='rgba(200,235,255,.8)';x.lineWidth=2.5;x.lineCap='round';
      for(let i=0;i<4;i++){const px=sx-52+i*34+Math.sin(t*2.4+i*1.7)*5;
        x.beginPath();x.moveTo(px,sy-6);x.lineTo(px+18,sy-6);x.stroke();}
      for(const px of[sx-62,sx+62]){x.fillStyle='#5d4022';x.fillRect(px-7,sy+16,14,16);}
      x.restore();},220,110,26);

    /* v1159 region 6 identity moved row2 (was beyond OUT_W unreachable), north bank:
       walkable pier over water, lighthouse living beam, bobbing
       boat, gulls, crates, fishing nets, sign; separate depth
       entities, foundation/contact/exact collision, existing
       interact, no extra button */
    const shoreT1154=()=>Date.now()/1000;
    /* sandy shore strip with shells, walkable */
    push(1412,6250,()=>{x.save();
      x.fillStyle='rgba(232,214,164,.75)';x.beginPath();
      x.ellipse(1412,6258,430,64,0,0,7);x.fill();
      for(let i=0;i<26;i++){const px=1056+((i*83)%720),py=6230+((i*37)%52);
        x.fillStyle=i%3?'#fff2dc':'#f2c8b8';x.beginPath();
        x.ellipse(px,py,7,4.5,(i%5)*.4,0,7);x.fill();
        x.strokeStyle='rgba(160,110,80,.5)';x.lineWidth=1.4;x.stroke();}
      x.restore();},920,180,18);
    /* pier deck over the water: planks, posts, rope, lantern */
    push(1096,6428,()=>{const t=shoreT1154();x.save();
      x.fillStyle='rgba(10,30,44,.35)';x.beginPath();
      x.ellipse(1096,6440,86,16,0,0,7);x.fill();
      for(const px of[1058,1134])for(const py of[6250,6334,6414]){
        x.fillStyle='#5d4022';x.fillRect(px-7,py-26,14,58);
        x.fillStyle='rgba(190,230,255,.55)';x.beginPath();
        x.ellipse(px,py+34,20,5,0,0,7);x.fill();}
      x.fillStyle='#8a6236';x.fillRect(1052,6212,88,216);
      x.strokeStyle='rgba(43,30,16,.55)';x.lineWidth=2.4;
      for(let py=6228;py<6428;py+=24){x.beginPath();
        x.moveTo(1052,py);x.lineTo(1140,py);x.stroke();}
      x.strokeStyle='#c8a86a';x.lineWidth=3;
      for(const px of[1058,1134]){x.beginPath();x.moveTo(px,6224);
        x.quadraticCurveTo(px+((px<1096)?-6:6),6318,px,6412);x.stroke();}
      const gl=.5+Math.sin(t*3.1)*.14;
      x.fillStyle='rgba(255,196,96,'+(.28+gl*.3)+')';x.beginPath();
      x.arc(1134,6250,30,0,7);x.fill();
      x.fillStyle='#3a2c1c';x.fillRect(1124,6232,20,26);
      x.fillStyle='#ffd75e';x.fillRect(1128,6237,12,16);
      x.restore();},220,300,30);
    /* moored boat bobbing beside the pier, hull solid */
    push(1252,6374,()=>{const t=shoreT1154(),bob=Math.sin(t*1.5)*3.4,
        rock=Math.sin(t*1.1)*.03;x.save();x.translate(1252,6374+bob);x.rotate(rock);
      x.fillStyle='rgba(10,30,44,.35)';x.beginPath();x.ellipse(0,30,86,13,0,0,7);x.fill();
      x.fillStyle='#7a4e2a';x.beginPath();
      x.moveTo(-82,-6);x.quadraticCurveTo(0,44,82,-6);x.lineTo(64,-22);
      x.lineTo(-64,-22);x.closePath();x.fill();
      x.fillStyle='#96683a';x.fillRect(-64,-26,128,10);
      x.strokeStyle='rgba(43,30,16,.5)';x.lineWidth=2.4;
      for(const py of[-2,12]){x.beginPath();x.moveTo(-72,py);
        x.quadraticCurveTo(0,py+22,72,py);x.stroke();}
      x.fillStyle='#5d4022';x.fillRect(-4,-118,8,96);
      x.fillStyle='#f2e6cc';x.beginPath();
      x.moveTo(6,-114);x.quadraticCurveTo(58,-72,6,-30);x.closePath();x.fill();
      x.strokeStyle='rgba(120,96,60,.6)';x.stroke();
      x.fillStyle='#c84e3c';x.beginPath();
      x.moveTo(-4,-118);x.lineTo(-34,-108+Math.sin(t*4)*3);x.lineTo(-4,-98);
      x.closePath();x.fill();
      x.restore();
      if(dist(hero.x,hero.y,1252,6374)<320)label999(1252,6232,'⛵ قایق اسکله','#c8ecff',17,true);
    },240,220,34);
    /* lighthouse: stone tower, living rotating beam, door step open */
    push(1736,6158,()=>{const sx=1736,sy=6158,t=shoreT1154();x.save();
      const ba=t*.55;
      x.save();x.translate(sx,sy-238);x.rotate(ba);
      const grd=x.createLinearGradient(0,0,340,0);
      grd.addColorStop(0,'rgba(255,230,150,.34)');grd.addColorStop(1,'rgba(255,230,150,0)');
      x.fillStyle=grd;x.beginPath();x.moveTo(0,0);x.lineTo(340,-44);x.lineTo(340,44);
      x.closePath();x.fill();x.restore();
      x.fillStyle='rgba(20,16,10,.34)';x.beginPath();x.ellipse(sx,sy+24,104,19,0,0,7);x.fill();
      x.fillStyle='#e8e0d0';x.beginPath();
      x.moveTo(sx-72,sy+20);x.lineTo(sx-46,sy-208);x.lineTo(sx+46,sy-208);x.lineTo(sx+72,sy+20);
      x.closePath();x.fill();
      x.fillStyle='#c84e3c';
      for(const py of[-176,-104,-32]){const ww=52+(py+208)*.11;
        x.beginPath();x.moveTo(sx-ww,sy+py);x.lineTo(sx+ww,sy+py);
        x.lineTo(sx+ww+5,sy+py+34);x.lineTo(sx-ww-5,sy+py+34);x.closePath();x.fill();}
      x.fillStyle='#5d4022';x.beginPath();
      x.moveTo(sx-24,sy+20);x.lineTo(sx-24,sy-50);x.quadraticCurveTo(sx,sy-72,sx+24,sy-50);
      x.lineTo(sx+24,sy+20);x.closePath();x.fill();
      x.fillStyle='#3a2c1c';x.fillRect(sx-34,sy-262,68,54);
      x.fillStyle='#ffe9a8';x.fillRect(sx-24,sy-252,48,34);
      x.strokeStyle='#3a2c1c';x.lineWidth=3;x.strokeRect(sx-24,sy-252,48,34);
      x.fillStyle='#8a2e22';x.beginPath();
      x.moveTo(sx-46,sy-262);x.quadraticCurveTo(sx,sy-312,sx+46,sy-262);
      x.closePath();x.fill();
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<400)label999(sx,sy-348,'🗼 فانوس دریایی ساحل','#ffe9a8',18,true);
    },760,470,40);
    /* crates, barrels and fishing net on the shore, solid */
    for(const cr of[[1468,6106],[1544,6130],[1392,6138]])
      push(cr[0],cr[1],()=>{const px=cr[0],py=cr[1];x.save();
        x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(px,py+30,46,11,0,0,7);x.fill();
        x.fillStyle='#96683a';x.fillRect(px-36,py-34,72,62);
        x.strokeStyle='#5d4022';x.lineWidth=3.4;x.strokeRect(px-36,py-34,72,62);
        x.beginPath();x.moveTo(px-36,py-34);x.lineTo(px+36,py+28);
        x.moveTo(px+36,py-34);x.lineTo(px-36,py+28);x.stroke();
        x.restore();},140,130,26);
    push(1620,6298,()=>{const t=shoreT1154();x.save();
      x.fillStyle='rgba(20,16,10,.28)';x.beginPath();x.ellipse(1620,6322,84,13,0,0,7);x.fill();
      x.strokeStyle='rgba(210,200,170,.85)';x.lineWidth=1.8;
      for(let i=0;i<7;i++){x.beginPath();x.moveTo(1552+i*23,6258);
        x.quadraticCurveTo(1552+i*23+Math.sin(t*1.4+i)*3,6290,1552+i*23,6318);x.stroke();}
      for(let i=0;i<4;i++){x.beginPath();x.moveTo(1552,6264+i*17);
        x.quadraticCurveTo(1620,6276+i*17,1688,6264+i*17);x.stroke();}
      x.fillStyle='#c84e3c';
      for(let i=0;i<5;i++){x.beginPath();x.arc(1560+i*30,6258,5,0,7);x.fill();}
      x.restore();},210,130,24);
    /* living gulls circling the pier */
    push(1376,6014,()=>{const t=shoreT1154();x.save();
      for(let i=0;i<6;i++){const a=t*.32+i*1.05,
          px=1376+Math.cos(a)*(150+i*26),py=6014+Math.sin(a)*44-i*9,
          flap=Math.sin(t*6+i*1.7)*8;
        x.strokeStyle='#f4f6f8';x.lineWidth=4;x.lineCap='round';
        x.beginPath();x.moveTo(px-17,py-flap);
        x.quadraticCurveTo(px-6,py+3,px,py);
        x.quadraticCurveTo(px+6,py+3,px+17,py-flap);x.stroke();
        x.fillStyle='#f4f6f8';x.beginPath();x.ellipse(px,py+2,8,4,0,0,7);x.fill();
        x.fillStyle='#e8a83c';x.beginPath();x.arc(px+9,py,2.6,0,7);x.fill();}
      x.restore();},640,220,20);
    /* shore sign, carved text, solid posts */
    push(1000,6180,()=>{const bx=1000,by=6180;x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(bx,by+16,58,12,0,0,7);x.fill();
      x.fillStyle='#6e4c28';x.fillRect(bx-54,by-58,11,72);x.fillRect(bx+43,by-58,11,72);
      x.fillStyle='#8a6236';x.fillRect(bx-74,by-128,148,78);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;x.strokeRect(bx-74,by-128,148,78);
      x.fillStyle='#ffe9a8';x.textAlign='center';x.font='800 18px Vazirmatn,Tahoma';
      x.fillText('ساحل و اسکله',bx,by-98);x.font='700 14px Vazirmatn,Tahoma';
      x.fillText('قایق‌ها در آب می‌رقصند',bx,by-74);x.fillText('فانوس راه را نشان می‌دهد',bx,by-56);
      x.restore();},210,190,24);

    /* v1159 region 7 identity moved row2 (was beyond OUT_W unreachable), north bank: mill house, living rotating waterwheel at the canal
       edge with foam, flour sacks, grain cart, ducks, sign;
       separate depth entities, foundation/contact/exact
       collision, existing interact, no extra button */
    const millT1155=()=>Date.now()/1000;
    /* millrace foam where the wheel meets the river, walkable edge */
    push(5736,6358,()=>{const t=millT1155();x.save();
      for(let i=0;i<9;i++){const px=5656+i*20+Math.sin(t*2.6+i*1.4)*6,
          py=6350+((i*23)%30);
        x.strokeStyle='rgba(220,242,255,.8)';x.lineWidth=3;x.lineCap='round';
        x.beginPath();x.moveTo(px,py);x.lineTo(px+15,py);x.stroke();}
      x.restore();},260,90,18);
    /* flour sacks by the mill door, solid */
    for(const sk of[[5604,6190],[5644,6206],[5850,6198]])
      push(sk[0],sk[1],()=>{const px=sk[0],py=sk[1];x.save();
        x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(px,py+22,36,10,0,0,7);x.fill();
        x.fillStyle='#e2d4b4';x.beginPath();
        x.moveTo(px-26,py+20);x.quadraticCurveTo(px-30,py-22,px-10,py-30);
        x.lineTo(px+10,py-30);x.quadraticCurveTo(px+30,py-22,px+26,py+20);
        x.closePath();x.fill();
        x.strokeStyle='rgba(120,96,60,.6)';x.lineWidth=2.4;x.stroke();
        x.strokeStyle='#a8743c';x.beginPath();x.moveTo(px-12,py-28);
        x.quadraticCurveTo(px,py-20,px+12,py-28);x.stroke();
        x.fillStyle='#8a6236';x.font='800 13px Vazirmatn,Tahoma';x.textAlign='center';
        x.fillText('آرد',px,py+8);
        x.restore();},110,110,26);
    /* grain cart with big wheels, solid */
    push(5412,6146,()=>{const px=5412,py=6146;x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(px,py+34,84,13,0,0,7);x.fill();
      x.fillStyle='#96683a';x.fillRect(px-72,py-30,144,44);
      x.strokeStyle='#5d4022';x.lineWidth=3;x.strokeRect(px-72,py-30,144,44);
      x.fillStyle='#eac258';x.beginPath();x.ellipse(px,py-34,66,17,0,Math.PI,0);x.fill();
      x.strokeStyle='#d8a83c';x.lineWidth=2.4;
      for(let i=0;i<8;i++){x.beginPath();x.moveTo(px-52+i*15,py-40);
        x.lineTo(px-46+i*15,py-56);x.stroke();}
      for(const wx of[px-46,px+46]){x.strokeStyle='#5d4022';x.lineWidth=5;
        x.beginPath();x.arc(wx,py+26,21,0,7);x.stroke();
        x.lineWidth=3;for(let i=0;i<4;i++){const a=i*Math.PI/4;
          x.beginPath();x.moveTo(wx-Math.cos(a)*19,py+26-Math.sin(a)*19);
          x.lineTo(wx+Math.cos(a)*19,py+26+Math.sin(a)*19);x.stroke();}}
      x.strokeStyle='#6e4c28';x.lineWidth=6;x.lineCap='round';
      x.beginPath();x.moveTo(px+72,py-8);x.lineTo(px+116,py+16);x.stroke();
      x.restore();},280,150,28);
    /* watermill house + living rotating waterwheel at river edge */
    push(5736,6158,()=>{const sx=5736,sy=6158,t=millT1155();x.save();
      x.fillStyle='rgba(20,16,10,.34)';x.beginPath();x.ellipse(sx,sy+24,132,20,0,0,7);x.fill();
      x.fillStyle='#9a8a6c';x.fillRect(sx-104,sy-150,208,170);
      x.fillStyle='#857277';x.fillRect(sx-104,sy-150,52,170);
      x.strokeStyle='rgba(43,30,16,.35)';x.lineWidth=2;
      for(let i=0;i<5;i++){x.beginPath();x.moveTo(sx-104,sy-116+i*34);
        x.lineTo(sx+104,sy-116+i*34);x.stroke();}
      x.fillStyle='#7a4e2a';x.beginPath();
      x.moveTo(sx-124,sy-146);x.lineTo(sx,sy-238);x.lineTo(sx+124,sy-146);
      x.closePath();x.fill();
      x.strokeStyle='rgba(43,30,16,.45)';x.lineWidth=2.6;
      for(let i=0;i<5;i++){x.beginPath();
        x.moveTo(sx-104+i*12,sy-158-i*15);x.lineTo(sx+104-i*12,sy-158-i*15);x.stroke();}
      x.fillStyle='#5d4022';x.beginPath();
      x.moveTo(sx-27,sy+20);x.lineTo(sx-27,sy-56);x.quadraticCurveTo(sx,sy-82,sx+27,sy-56);
      x.lineTo(sx+27,sy+20);x.closePath();x.fill();
      x.fillStyle='rgba(255,196,96,.92)';
      x.fillRect(sx-82,sy-118,34,40);x.fillRect(sx+48,sy-118,34,40);
      x.strokeStyle='#5d4022';x.lineWidth=3;
      x.strokeRect(sx-82,sy-118,34,40);x.strokeRect(sx+48,sy-118,34,40);
      x.beginPath();x.moveTo(sx-65,sy-118);x.lineTo(sx-65,sy-78);
      x.moveTo(sx+65,sy-118);x.lineTo(sx+65,sy-78);x.stroke();
      /* waterwheel: rim, spokes, paddles, turning with the river */
      const wx=sx+150,wy=sy+96,a=t*.7;
      x.strokeStyle='#5d4022';x.lineWidth=9;
      x.beginPath();x.moveTo(wx-58,sy+20);x.lineTo(wx,wy);x.stroke();
      x.save();x.translate(wx,wy);x.rotate(a);
      x.strokeStyle='#6e4c28';x.lineWidth=8;
      x.beginPath();x.arc(0,0,74,0,7);x.stroke();
      x.lineWidth=5;x.beginPath();x.arc(0,0,44,0,7);x.stroke();
      for(let i=0;i<8;i++){const pa=i*Math.PI/4;
        x.beginPath();x.moveTo(0,0);
        x.lineTo(Math.cos(pa)*74,Math.sin(pa)*74);x.stroke();
        x.save();x.translate(Math.cos(pa)*74,Math.sin(pa)*74);x.rotate(pa);
        x.fillStyle='#96683a';x.fillRect(-6,-24,12,48);x.restore();}
      x.restore();
      x.fillStyle='#3a2c1c';x.beginPath();x.arc(wx,wy,12,0,7);x.fill();
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<420)label999(sx,sy-282,'⚙️ آسیاب آبی رود','#ffe9a8',18,true);
    },560,470,40);
    /* living ducks paddling near the millrace */
    push(5516,6386,()=>{const t=millT1155();x.save();
      for(let i=0;i<4;i++){const px=5456+i*44+Math.sin(t*.5+i*1.9)*14,
          py=6378+((i*17)%26)+Math.sin(t*1.8+i)*2.4,dir=Math.cos(t*.5+i*1.9)>=0?1:-1;
        x.strokeStyle='rgba(200,235,255,.6)';x.lineWidth=2.2;
        x.beginPath();x.ellipse(px,py+9,24,5,0,0,7);x.stroke();
        x.fillStyle=i%2?'#e8e2d4':'#b8a888';x.beginPath();
        x.ellipse(px,py,17,10,0,0,7);x.fill();
        x.beginPath();x.arc(px+dir*15,py-9,7,0,7);x.fill();
        x.fillStyle='#e8a83c';x.beginPath();
        x.moveTo(px+dir*21,py-10);x.lineTo(px+dir*30,py-7);x.lineTo(px+dir*21,py-5);
        x.closePath();x.fill();
        x.fillStyle='#2c2114';x.beginPath();x.arc(px+dir*17,py-11,1.8,0,7);x.fill();}
      x.restore();},300,110,20);
    /* river-mill sign, carved text, solid posts */
    push(5096,6180,()=>{const bx=5096,by=6180;x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(bx,by+16,58,12,0,0,7);x.fill();
      x.fillStyle='#6e4c28';x.fillRect(bx-54,by-58,11,72);x.fillRect(bx+43,by-58,11,72);
      x.fillStyle='#8a6236';x.fillRect(bx-74,by-128,148,78);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;x.strokeRect(bx-74,by-128,148,78);
      x.fillStyle='#ffe9a8';x.textAlign='center';x.font='800 18px Vazirmatn,Tahoma';
      x.fillText('رود و آسیاب',bx,by-98);x.font='700 14px Vazirmatn,Tahoma';
      x.fillText('چرخ آسیاب با رود می‌چرخد',bx,by-74);x.fillText('آرد تازه هر بامداد',bx,by-56);
      x.restore();},210,190,24);

    /* v1156 region 8 (watchtower) deep identity beyond v1122
       braziers/notice, north bank row2: stone lookout tower,
       waving banner, living signal fire, archery targets,
       weapon rack, supply crates, sign; separate depth
       entities foundation/contact/exact collision */
    const watchT1156=()=>Date.now()/1000;
    for(const tg of[[9560,6100],[9660,6136]])
      push(tg[0],tg[1],()=>{const px=tg[0],py=tg[1],t=watchT1156();x.save();
        x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(px,py+34,44,10,0,0,7);x.fill();
        x.strokeStyle='#5d4022';x.lineWidth=7;x.lineCap='round';
        x.beginPath();x.moveTo(px-24,py+32);x.lineTo(px,py-6);x.lineTo(px+24,py+32);x.stroke();
        const sw=Math.sin(t*1.3+px)*2;
        for(const[rr,cc]of[[34,'#e8e0d0'],[25,'#c84e3c'],[16,'#e8e0d0'],[8,'#e8a83c']]){
          x.fillStyle=cc;x.beginPath();x.arc(px+sw,py-38,rr,0,7);x.fill();}
        x.strokeStyle='#7a4e2a';x.lineWidth=3;
        x.beginPath();x.moveTo(px+sw+30,py-58);x.lineTo(px+sw+4,py-40);x.stroke();
        x.fillStyle='#c84e3c';x.beginPath();x.moveTo(px+sw+30,py-58);
        x.lineTo(px+sw+42,py-64);x.lineTo(px+sw+34,py-50);x.closePath();x.fill();
        x.restore();},150,170,26);
    push(10060,6120,()=>{const px=10060,py=6120;x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(px,py+30,66,12,0,0,7);x.fill();
      x.fillStyle='#6e4c28';x.fillRect(px-58,py-64,10,92);x.fillRect(px+48,py-64,10,92);
      x.fillRect(px-58,py-58,116,9);x.fillRect(px-58,py+8,116,9);
      for(let i=0;i<4;i++){const sx2=px-36+i*24;
        x.strokeStyle='#c8ccd4';x.lineWidth=4;x.beginPath();
        x.moveTo(sx2,py-52);x.lineTo(sx2,py-2);x.stroke();
        x.fillStyle='#e8a83c';x.fillRect(sx2-9,py-8,18,5);
        x.fillStyle='#3a2c1c';x.fillRect(sx2-3,py-2,6,22);}
      x.restore();},190,160,26);
    for(const cr of[[9760,6210],[9840,6236]])
      push(cr[0],cr[1],()=>{const px=cr[0],py=cr[1];x.save();
        x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(px,py+28,42,10,0,0,7);x.fill();
        x.fillStyle='#96683a';x.fillRect(px-34,py-32,68,58);
        x.strokeStyle='#5d4022';x.lineWidth=3.4;x.strokeRect(px-34,py-32,68,58);
        x.beginPath();x.moveTo(px-34,py-32);x.lineTo(px+34,py+26);
        x.moveTo(px+34,py-32);x.lineTo(px-34,py+26);x.stroke();
        x.restore();},130,120,26);
    push(9832,6158,()=>{const sx=9832,sy=6158,t=watchT1156();x.save();
      x.fillStyle='rgba(20,16,10,.36)';x.beginPath();x.ellipse(sx,sy+26,116,20,0,0,7);x.fill();
      x.fillStyle='#8a7a5c';x.beginPath();
      x.moveTo(sx-88,sy+22);x.lineTo(sx-64,sy-268);x.lineTo(sx+64,sy-268);
      x.lineTo(sx+88,sy+22);x.closePath();x.fill();
      x.fillStyle='#77684e';x.beginPath();
      x.moveTo(sx-88,sy+22);x.lineTo(sx-64,sy-268);x.lineTo(sx-18,sy-268);
      x.lineTo(sx-30,sy+22);x.closePath();x.fill();
      x.strokeStyle='rgba(43,30,16,.35)';x.lineWidth=2;
      for(let i=0;i<7;i++){x.beginPath();
        x.moveTo(sx-82+i*3,sy-30-i*36);x.lineTo(sx+82-i*3,sy-30-i*36);x.stroke();}
      x.fillStyle='#9a8a6c';x.fillRect(sx-84,sy-300,168,34);
      for(let i=0;i<6;i++)x.fillRect(sx-84+i*30,sy-326,18,28);
      x.fillStyle='#5d4022';x.beginPath();
      x.moveTo(sx-26,sy+22);x.lineTo(sx-26,sy-52);x.quadraticCurveTo(sx,sy-78,sx+26,sy-52);
      x.lineTo(sx+26,sy+22);x.closePath();x.fill();
      x.fillStyle='rgba(255,196,96,.92)';
      x.fillRect(sx-14,sy-196,28,40);x.fillRect(sx-14,sy-118,28,34);
      x.strokeStyle='#5d4022';x.lineWidth=3;
      x.strokeRect(sx-14,sy-196,28,40);x.strokeRect(sx-14,sy-118,28,34);
      /* waving banner + living signal fire on the crown */
      x.strokeStyle='#3a2c1c';x.lineWidth=6;x.beginPath();
      x.moveTo(sx+52,sy-300);x.lineTo(sx+52,sy-392);x.stroke();
      const wv=Math.sin(t*3.2)*7;
      x.fillStyle='#c84e3c';x.beginPath();x.moveTo(sx+52,sy-392);
      x.quadraticCurveTo(sx+96,sy-384+wv,sx+128,sy-372+wv*1.4);
      x.quadraticCurveTo(sx+94,sy-360+wv,sx+52,sy-352);x.closePath();x.fill();
      x.fillStyle='#ffe9a8';x.beginPath();x.arc(sx+80,sy-372+wv*.6,9,0,7);x.fill();
      const fh=34+Math.sin(t*9.3)*9+Math.sin(t*17.1)*5,lean=Math.sin(t*5.7)*8;
      x.fillStyle='rgba(255,150,50,.30)';x.beginPath();
      x.arc(sx-38,sy-330,54+Math.sin(t*7)*8,0,7);x.fill();
      x.fillStyle='#ff8a2a';x.beginPath();x.moveTo(sx-56,sy-312);
      x.quadraticCurveTo(sx-50,sy-312-fh*.6,sx-38+lean,sy-312-fh);
      x.quadraticCurveTo(sx-26,sy-312-fh*.6,sx-20,sy-312);x.closePath();x.fill();
      x.fillStyle='#ffd75e';x.beginPath();x.moveTo(sx-47,sy-312);
      x.quadraticCurveTo(sx-38+lean*.6,sy-312-fh*.62,sx-29,sy-312);x.closePath();x.fill();
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<460)label999(sx,sy-430,'🗼 برج دیده‌بانی نگهبانان','#ffe9a8',18,true);
    },520,560,40);
    push(9192,6180,()=>{const bx=9192,by=6180;x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(bx,by+16,58,12,0,0,7);x.fill();
      x.fillStyle='#6e4c28';x.fillRect(bx-54,by-58,11,72);x.fillRect(bx+43,by-58,11,72);
      x.fillStyle='#8a6236';x.fillRect(bx-74,by-128,148,78);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;x.strokeRect(bx-74,by-128,148,78);
      x.fillStyle='#ffe9a8';x.textAlign='center';x.font='800 18px Vazirmatn,Tahoma';
      x.fillText('برج دیده‌بانی',bx,by-98);x.font='700 14px Vazirmatn,Tahoma';
      x.fillText('آتش نشانه همیشه روشن',bx,by-74);x.fillText('هدف تیراندازی نگهبانان',bx,by-56);
      x.restore();},210,190,24);

    /* v1157 region 9 (luminous garden) deep identity, north
       bank row2, WITHOUT sky island (design unapproved):
       moon-gate arch, glowing crystal flowers, light trees,
       luminous mushrooms, stone lanterns, fireflies, sign;
       separate depth entities foundation/contact/collision */
    const glowT1157=()=>Date.now()/1000;
    for(const mf of[[13560,6220],[13720,6252],[14160,6216],[14300,6248]])
      push(mf[0],mf[1],()=>{const px=mf[0],py=mf[1],t=glowT1157(),
          pu=.6+Math.sin(t*2.2+px)*.25;x.save();
        x.fillStyle='rgba(120,240,220,'+(.16*pu)+')';x.beginPath();
        x.ellipse(px,py+8,66,18,0,0,7);x.fill();
        x.fillStyle='#e8f4e4';x.fillRect(px-6,py-22,12,30);
        x.fillStyle='rgba(90,220,200,.92)';x.beginPath();
        x.ellipse(px,py-26,30,16,0,Math.PI,0);x.fill();
        x.fillStyle='rgba(220,255,248,.95)';
        for(const dx of[-16,0,15]){x.beginPath();
          x.arc(px+dx,py-34-Math.abs(dx)*.3,3.4,0,7);x.fill();}
        x.restore();},170,110,22);
    for(const cf of[[13480,6120],[13620,6092],[14240,6100],[14380,6132]])
      push(cf[0],cf[1],()=>{const px=cf[0],py=cf[1],t=glowT1157(),
          pu=.65+Math.sin(t*2.8+px*1.7)*.3;x.save();
        x.fillStyle='rgba(255,170,230,'+(.18*pu)+')';x.beginPath();
        x.ellipse(px,py+10,58,16,0,0,7);x.fill();
        x.strokeStyle='#3e7a4a';x.lineWidth=4;x.lineCap='round';
        x.beginPath();x.moveTo(px,py+12);
        x.quadraticCurveTo(px+Math.sin(t*1.6+px)*5,py-16,px,py-34);x.stroke();
        for(let i=0;i<6;i++){const a=i*Math.PI/3+t*.25;
          x.fillStyle='rgba(255,150,220,.88)';x.beginPath();
          x.ellipse(px+Math.cos(a)*17,py-40+Math.sin(a)*11,13,8,a,0,7);x.fill();}
        x.fillStyle='#fff2b8';x.beginPath();x.arc(px,py-40,8.5,0,7);x.fill();
        x.restore();},160,130,22);
    for(const lt of[[13380,6036],[14460,6044]])
      push(lt[0],lt[1],()=>{const px=lt[0],py=lt[1],t=glowT1157();x.save();
        x.fillStyle='rgba(20,30,16,.32)';x.beginPath();x.ellipse(px,py+22,74,16,0,0,7);x.fill();
        x.strokeStyle='#5d4022';x.lineWidth=15;x.lineCap='round';
        x.beginPath();x.moveTo(px,py+20);x.quadraticCurveTo(px-8,py-60,px+4,py-118);x.stroke();
        x.lineWidth=8;
        x.beginPath();x.moveTo(px,py-74);x.quadraticCurveTo(px-52,py-104,px-78,py-138);x.stroke();
        x.beginPath();x.moveTo(px+2,py-92);x.quadraticCurveTo(px+50,py-118,px+74,py-148);x.stroke();
        for(let i=0;i<26;i++){const a=i*2.4,rr=34+(i*29)%66,
            lx=px+Math.cos(a)*rr,ly=py-158+Math.sin(a)*rr*.52,
            tw=.55+Math.sin(t*3+i*1.9)*.4;
          x.fillStyle='rgba(190,255,210,'+(.35+.5*tw)+')';
          x.beginPath();x.arc(lx,ly,5.5,0,7);x.fill();}
        x.restore();},280,300,30);
    for(const sl of[[13780,6180],[14080,6180]])
      push(sl[0],sl[1],()=>{const px=sl[0],py=sl[1],t=glowT1157(),
          gl=.55+Math.sin(t*3.4+px)*.18;x.save();
        x.fillStyle='rgba(255,220,150,'+(.22*gl)+')';x.beginPath();
        x.ellipse(px,py-38,62,40,0,0,7);x.fill();
        x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(px,py+16,40,10,0,0,7);x.fill();
        x.fillStyle='#8a8a80';x.fillRect(px-26,py+2,52,14);
        x.fillRect(px-8,py-34,16,38);x.fillRect(px-24,py-64,48,32);
        x.fillStyle='#ffe9a8';x.fillRect(px-15,py-56,30,17);
        x.fillStyle='#6e6e64';x.beginPath();
        x.moveTo(px-34,py-64);x.lineTo(px,py-92);x.lineTo(px+34,py-64);
        x.closePath();x.fill();
        x.restore();},170,170,26);
    /* moon gate: stone ring arch, centre walkable */
    push(13928,6158,()=>{const sx=13928,sy=6158,t=glowT1157();x.save();
      x.fillStyle='rgba(20,16,10,.32)';x.beginPath();x.ellipse(sx,sy+24,128,18,0,0,7);x.fill();
      x.fillStyle='rgba(170,240,255,'+(.10+Math.sin(t*1.8)*.04)+')';
      x.beginPath();x.arc(sx,sy-104,86,0,7);x.fill();
      x.strokeStyle='#9aa294';x.lineWidth=30;
      x.beginPath();x.arc(sx,sy-104,104,0,7);x.stroke();
      x.strokeStyle='rgba(60,70,58,.5)';x.lineWidth=3;
      for(let i=0;i<10;i++){const a=i*Math.PI/5;
        x.beginPath();x.moveTo(sx+Math.cos(a)*90,sy-104+Math.sin(a)*90);
        x.lineTo(sx+Math.cos(a)*118,sy-104+Math.sin(a)*118);x.stroke();}
      x.fillStyle='#8a8a80';
      x.fillRect(sx-128,sy-8,44,32);x.fillRect(sx+84,sy-8,44,32);
      for(let i=0;i<12;i++){const a=t*.5+i*.52,
          px=sx+Math.cos(a)*104,py=sy-104+Math.sin(a)*104;
        x.fillStyle='rgba(200,255,240,'+(.5+Math.sin(t*4+i)*.4)+')';
        x.beginPath();x.arc(px,py,4.6,0,7);x.fill();}
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<440)label999(sx,sy-262,'🌙 دروازهٔ ماه باغ نورانی','#d8ffe9',18,true);
    },420,420,36);
    push(13928,5980,()=>{const t=glowT1157();x.save();
      for(let i=0;i<18;i++){const px=13560+((i*173)%760)+Math.sin(t*.7+i*2.1)*36,
          py=5960+((i*61)%190)+Math.sin(t*1.3+i)*14,
          tw=.35+Math.abs(Math.sin(t*2.6+i*1.7))*.65;
        x.fillStyle='rgba(255,240,170,'+tw+')';
        x.beginPath();x.arc(px,py,3.6,0,7);x.fill();
        x.fillStyle='rgba(255,240,170,'+(tw*.25)+')';
        x.beginPath();x.arc(px,py,10,0,7);x.fill();}
      x.restore();},920,300,18);
    push(13288,6180,()=>{const bx=13288,by=6180;x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(bx,by+16,58,12,0,0,7);x.fill();
      x.fillStyle='#6e4c28';x.fillRect(bx-54,by-58,11,72);x.fillRect(bx+43,by-58,11,72);
      x.fillStyle='#8a6236';x.fillRect(bx-74,by-128,148,78);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;x.strokeRect(bx-74,by-128,148,78);
      x.fillStyle='#ffe9a8';x.textAlign='center';x.font='800 18px Vazirmatn,Tahoma';
      x.fillText('باغ نورانی',bx,by-98);x.font='700 14px Vazirmatn,Tahoma';
      x.fillText('گل‌های بلوری می‌درخشند',bx,by-74);x.fillText('از دروازهٔ ماه بگذر',bx,by-56);
      x.restore();},210,190,24);

    /* v1158 region 10 (ash crown) deep identity, north bank
       row2: obsidian crown monument with living embers, ash
       trees, ember vents, cracked crown ring walkable,
       braziers, sign; separate depth entities foundation/
       contact/exact collision, existing interact */
    const ashT1158=()=>Date.now()/1000;
    push(18024,6228,()=>{const t=ashT1158();x.save();
      x.strokeStyle='rgba(90,80,74,.85)';x.lineWidth=17;
      x.beginPath();x.ellipse(18024,6228,330,62,0,0,7);x.stroke();
      x.strokeStyle='rgba(255,120,50,.55)';x.lineWidth=3.4;
      for(let i=0;i<9;i++){const a=i*.7+.3,
          px=18024+Math.cos(a)*330,py=6228+Math.sin(a)*62,
          pu=.4+Math.abs(Math.sin(t*2.4+i*1.6))*.6;
        x.strokeStyle='rgba(255,130,55,'+pu+')';
        x.beginPath();x.moveTo(px-22,py);x.lineTo(px+4,py-5);x.lineTo(px+24,py+2);x.stroke();}
      x.restore();},820,220,18);
    for(const at of[[17560,6052],[18480,6060]])
      push(at[0],at[1],()=>{const px=at[0],py=at[1],t=ashT1158();x.save();
        x.fillStyle='rgba(16,12,10,.34)';x.beginPath();x.ellipse(px,py+22,72,15,0,0,7);x.fill();
        x.strokeStyle='#3a3230';x.lineWidth=16;x.lineCap='round';
        x.beginPath();x.moveTo(px,py+20);x.quadraticCurveTo(px-10,py-64,px+2,py-128);x.stroke();
        x.lineWidth=8;
        for(const[dx,dy]of[[-84,-168],[-40,-196],[44,-192],[86,-158]]) {
          x.beginPath();x.moveTo(px,py-96);
          x.quadraticCurveTo(px+dx*.6,py-140,px+dx,py+dy+40);x.stroke();
          x.fillStyle='rgba(255,140,60,'+(.5+Math.sin(t*3+dx)*.35)+')';
          x.beginPath();x.arc(px+dx,py+dy+40,5,0,7);x.fill();}
        x.restore();},300,320,30);
    for(const ev of[[17740,6204],[18310,6212]])
      push(ev[0],ev[1],()=>{const px=ev[0],py=ev[1],t=ashT1158();x.save();
        x.fillStyle='rgba(16,12,10,.32)';x.beginPath();x.ellipse(px,py+16,58,13,0,0,7);x.fill();
        x.fillStyle='#4a403c';x.beginPath();
        x.moveTo(px-52,py+14);x.lineTo(px-26,py-26);x.lineTo(px+8,py-38);
        x.lineTo(px+48,py-14);x.lineTo(px+54,py+14);x.closePath();x.fill();
        const pu=.55+Math.sin(t*3.1+px)*.35;
        x.fillStyle='rgba(255,120,45,'+pu+')';x.beginPath();
        x.ellipse(px,py-24,20,7,0,0,7);x.fill();
        for(let i=0;i<5;i++){const ph=((t*.45+i*.21+px*.001)%1+1)%1;
          x.fillStyle='rgba(255,170,80,'+(.85*(1-ph))+')';
          x.beginPath();x.arc(px+Math.sin(ph*9+i)*15,py-32-ph*76,4.6-ph*2.4,0,7);x.fill();}
        x.restore();},190,170,26);
    for(const bz of[[17860,6132],[18188,6132]])
      push(bz[0],bz[1],()=>{const px=bz[0],py=bz[1],t=ashT1158();x.save();
        x.fillStyle='rgba(16,12,10,.32)';x.beginPath();x.ellipse(px,py+18,48,12,0,0,7);x.fill();
        x.strokeStyle='#2c2422';x.lineWidth=7;x.lineCap='round';
        for(const lx of[-24,0,24]){x.beginPath();
          x.moveTo(px+lx*.5,py-24);x.lineTo(px+lx,py+16);x.stroke();}
        x.fillStyle='#3a3230';x.beginPath();x.ellipse(px,py-28,40,13,0,0,7);x.fill();
        const fh=40+Math.sin(t*8.7+px)*10+Math.sin(t*15.3)*6,lean=Math.sin(t*5.1+px)*9;
        x.fillStyle='rgba(255,140,50,.28)';x.beginPath();x.arc(px,py-52,56,0,7);x.fill();
        x.fillStyle='#ff8a2a';x.beginPath();x.moveTo(px-20,py-32);
        x.quadraticCurveTo(px-14,py-32-fh*.6,px+lean,py-32-fh);
        x.quadraticCurveTo(px+14,py-32-fh*.6,px+20,py-32);x.closePath();x.fill();
        x.fillStyle='#ffd75e';x.beginPath();x.moveTo(px-10,py-32);
        x.quadraticCurveTo(px+lean*.6,py-32-fh*.6,px+10,py-32);x.closePath();x.fill();
        x.restore();},190,190,28);
    /* obsidian crown monument: five spires, ember heart */
    push(18024,6158,()=>{const sx=18024,sy=6158,t=ashT1158();x.save();
      x.fillStyle='rgba(16,12,10,.38)';x.beginPath();x.ellipse(sx,sy+28,150,22,0,0,7);x.fill();
      x.fillStyle='#5a4f48';x.beginPath();x.ellipse(sx,sy+20,138,30,0,0,7);x.fill();
      x.fillStyle='#6e6058';x.beginPath();x.ellipse(sx,sy+10,116,24,0,0,7);x.fill();
      const spires=[[-104,150],[-56,238],[0,320],[56,238],[104,150]];
      for(const[dx,hh]of spires){
        x.fillStyle='#2e2a30';x.beginPath();
        x.moveTo(sx+dx-30,sy+12);x.lineTo(sx+dx,sy-hh);x.lineTo(sx+dx+30,sy+12);
        x.closePath();x.fill();
        x.fillStyle='#45404c';x.beginPath();
        x.moveTo(sx+dx-30,sy+12);x.lineTo(sx+dx,sy-hh);x.lineTo(sx+dx-6,sy+12);
        x.closePath();x.fill();
        x.fillStyle='rgba(255,150,60,'+(.55+Math.sin(t*3.4+dx)*.35)+')';
        x.beginPath();x.arc(sx+dx,sy-hh+16,5.4,0,7);x.fill();}
      const pu=.6+Math.sin(t*2.6)*.3;
      x.fillStyle='rgba(255,130,50,'+(.30*pu)+')';x.beginPath();
      x.arc(sx,sy-118,66,0,7);x.fill();
      x.fillStyle='#ff9a3c';x.beginPath();
      x.moveTo(sx,sy-162);x.lineTo(sx+30,sy-118);x.lineTo(sx,sy-74);
      x.lineTo(sx-30,sy-118);x.closePath();x.fill();
      x.fillStyle='#ffe2a8';x.beginPath();
      x.moveTo(sx,sy-142);x.lineTo(sx+16,sy-118);x.lineTo(sx,sy-94);
      x.lineTo(sx-16,sy-118);x.closePath();x.fill();
      for(let i=0;i<10;i++){const ph=((t*.35+i*.13)%1+1)%1;
        x.fillStyle='rgba(255,180,90,'+(.8*(1-ph))+')';
        x.beginPath();x.arc(sx+Math.sin(ph*12+i*2.2)*70,
          sy-90-ph*190,4.8-ph*2.6,0,7);x.fill();}
      x.restore();
      if(dist(hero.x,hero.y,sx,sy)<480)label999(sx,sy-372,'👑 تاج خاکستر','#ffb37a',18,true);
    },560,520,40);
    push(17384,6180,()=>{const bx=17384,by=6180;x.save();
      x.fillStyle='rgba(20,16,10,.30)';x.beginPath();x.ellipse(bx,by+16,58,12,0,0,7);x.fill();
      x.fillStyle='#6e4c28';x.fillRect(bx-54,by-58,11,72);x.fillRect(bx+43,by-58,11,72);
      x.fillStyle='#8a6236';x.fillRect(bx-74,by-128,148,78);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;x.strokeRect(bx-74,by-128,148,78);
      x.fillStyle='#ffe9a8';x.textAlign='center';x.font='800 18px Vazirmatn,Tahoma';
      x.fillText('تاج خاکستر',bx,by-98);x.font='700 14px Vazirmatn,Tahoma';
      x.fillText('اخگرهای تاج هنوز زنده‌اند',bx,by-74);x.fillText('از حلقهٔ ترک‌خورده بگذر',bx,by-56);
      x.restore();},210,190,24);
    push(W/2,H-518,()=>{
      drawHouse996(16,W/2,H-400,null,null,'ground');
    },360,400,118);
    push(W/2,H-400,()=>{
      const drawn=drawHouse996(16,W/2,H-400,null,null,'body');
      if(drawn&&dist(hero.x,hero.y,W/2,H-420)<560)
        label999(W/2,H-400-geom996(16).h-20,'🏰 دروازه برگشت به شهر خاکستر',
          '#ffd75e',24,true);
      if(drawn)thresholdRing1109(W/2,H-353,62);
    },360,400);
    /* v1001 bridge is signposted on the entry avenue itself:
       district 8 canal bridge due north of the return gate */
    push(W/2+212,H-1469,()=>{
      /* v1041 sign beside the south landing, bridge structure in the same view (was 969px south, sign alone live); v1027 sign clear of the avenue path, carved text on
         the board: never blank, never closing the route */
      x.save();
      x.fillStyle='rgba(20,26,12,.28)';
      x.beginPath();x.moveTo(W/2+176,H-1397);
      x.lineTo(W/2+212,H-1407);x.lineTo(W/2+250,H-1399);
      x.lineTo(W/2+232,H-1389);x.lineTo(W/2+190,H-1380); /* v1042 sign contact shadow seated at its posts, was a 700px dark streak to the gate */
      x.closePath();x.fill();
      x.fillStyle='#6e4c28';
      x.fillRect(W/2+176,H-1479,11,80);
      x.fillRect(W/2+236,H-1479,11,80);
      x.fillStyle='#8a6236';x.fillRect(W/2+156,H-1515,112,40);
      x.strokeStyle='rgba(43,30,16,.85)';x.lineWidth=3;
      x.strokeRect(W/2+156,H-1515,112,40);
      x.fillStyle='#ffe9a8';x.textAlign='center';
      x.font='800 20px Vazirmatn,Tahoma';
      x.fillText('پل چوبی ↑',W/2+212,H-1487);x.restore();
    },220,180);
    if(Math.abs(hero.x-W/2)<2012&&Math.abs(hero.y-H/2)<2012){
      if(typeof drawPlazaFountain864==='function')
        push(W/2,H/2+178,()=>drawPlazaFountain864(),420,420);if(buildTarget1042.length)buildTarget1042[buildTarget1042.length-1].iso1040=true;
      if(typeof drawPlazaStall864==='function')
        for(let i=0;i<8;i++){
          const a=i*Math.PI/4;
          const sx=W/2+Math.cos(a)*520;
          const sy=H/2+Math.sin(a)*360;
          push(sx,sy+140,()=>drawPlazaStall864(i,sx,sy),260,280);if(buildTarget1042.length)buildTarget1042[buildTarget1042.length-1].iso1040=true;
        }
    }
    buildTarget1042.sort((a,b)=>a.y-b.y);
    entities996._static1009=buildTarget1042;
    entities996._staticKey1009=staticKey1009;
    }
    const staticList1042=staticSrc1042||entities996._static1009;
    const staticCount1018=0; /* v1042 ents holds only living bodies now */
    for(const n of npcNear996(low1008?420:760)){ /* v1035 fewer living bodies at low FPS */
      /* v1038 living entity cached on the body, only x/y move */
      if(!n._ent1038)n._ent1038={x:n.x,y:n.y,
        b1020:[0,0,0,0],
        f:()=>{if(typeof drawNpc==='function')
          rideBridge1026(n.x,n.y,()=>drawNpc(n))}};
      const ne1038=n._ent1038;
      ne1038.x=n.x;ne1038.y=n.y;
      ne1038.b1020[0]=n.x-60;ne1038.b1020[1]=n.y-180;
      ne1038.b1020[2]=n.x+60;ne1038.b1020[3]=n.y;
      if(inView(n.x,n.y,120,180))ents.push(ne1038);
    }
    const bn=builder996();
    if(bn&&Math.abs(hero.x-bn.home)<820&&
       Math.abs(hero.y-bn.homeY)<820){
      if(typeof npcState==='function'){
        const st=npcState(bn);bn.x=st.x;bn.y=st.y;bn.dir=st.dir;
      }
      if(!bn._ent1038)bn._ent1038={x:bn.x,y:bn.y,
        b1020:[0,0,0,0],
        f:()=>{if(typeof drawNpc==='function')
          rideBridge1026(bn.x,bn.y,()=>drawNpc(bn))}};
      bn._ent1038.x=bn.x;bn._ent1038.y=bn.y;
      bn._ent1038.b1020[0]=bn.x-60;
      bn._ent1038.b1020[1]=bn.y-180;
      bn._ent1038.b1020[2]=bn.x+60;
      bn._ent1038.b1020[3]=bn.y;
      if(inView(bn.x,bn.y,120,180))ents.push(bn._ent1038);
    }
    if(typeof remotePlayers!=='undefined'&&remotePlayers)
      for(const rp of remotePlayers.values())
        if(rp.scene==='outside'&&
           Math.abs(hero.x-rp.x)<1400&&
           Math.abs(hero.y-rp.y)<1400){
          if(!rp._ent1038)rp._ent1038={x:rp.x,y:rp.y,
            b1020:[0,0,0,0],
            f:()=>rideBridge1026(rp.x,rp.y,
              ()=>drawRemotePlayer(rp))};
          rp._ent1038.x=rp.x;rp._ent1038.y=rp.y;
          rp._ent1038.b1020[0]=rp.x-60;
          rp._ent1038.b1020[1]=rp.y-180;
          rp._ent1038.b1020[2]=rp.x+60;
          rp._ent1038.b1020[3]=rp.y;
          if(inView(rp.x,rp.y,120,180))
            ents.push(rp._ent1038);
        }
    if(typeof CATS!=='undefined'&&CATS&&
       typeof drawCat==='function')
      for(const c of CATS)
        if(c.scene==='outside'&&
           Math.abs(hero.x-c.x)<1100&&
           Math.abs(hero.y-c.y)<1100){
          if(!c._ent1038)c._ent1038={x:c.x,y:c.y,
            b1020:[0,0,0,0],
            f:()=>rideBridge1026(c.x,c.y,()=>drawCat(c))};
          c._ent1038.x=c.x;c._ent1038.y=c.y;
          c._ent1038.b1020[0]=c.x-45;
          c._ent1038.b1020[1]=c.y-90;
          c._ent1038.b1020[2]=c.x+45;
          c._ent1038.b1020[3]=c.y;
          if(inView(c.x,c.y,90,90))ents.push(c._ent1038);
        }
    /* v1038 hero/companion entities persist, only x/y move */
    if(!entities996._heroEnt1038)
      entities996._heroEnt1038={x:hero.x,y:hero.y,f:()=>{
        /* v1026 the ACTIVE outside renderer rides the hero on
           the deck camber; v1025 lifted him only in the reset
           renderer this file supersedes outside */
        rideBridge1026(hero.x,hero.y,()=>{
          if(typeof drawHeroRing==='function')drawHeroRing();
          if(typeof drawHero==='function')
            drawHero(typeof heroAlpha!=='undefined'?heroAlpha:1);
        });
      }};
    entities996._heroEnt1038.x=hero.x;
    entities996._heroEnt1038.y=hero.y;
    ents.push(entities996._heroEnt1038);
    if(!entities996._compEnt1038)
      entities996._compEnt1038={x:hero.x,y:hero.y+16,
        f:()=>{if(typeof drawCompanion==='function')
          drawCompanion()}};
    entities996._compEnt1038.x=hero.x;
    entities996._compEnt1038.y=
      typeof compPos!=='undefined'&&compPos?
        compPos.y:hero.y+16;
    ents.push(entities996._compEnt1038);
    /* v1018 static list pre-sorted once; merge only the few
       living bodies instead of sorting hundreds every frame */
    /* v1036 reuse dynamic + merged buffers (double-buffered so
       the previous frame list stays intact); splice/sort/fresh
       arrays every frame cost FPS at the north gate/bridges */
    if(!entities996._dyn1036)entities996._dyn1036=[];
    const dyn1018=entities996._dyn1036;dyn1018.length=0;
    for(let i1036=staticCount1018;i1036<ents.length;i1036++)
      dyn1018.push(ents[i1036]);
    ents.length=staticCount1018;
    dyn1018.sort((a,b)=>a.y-b.y);
    if(!entities996._merged1036)
      entities996._merged1036=[[],[]];
    entities996._mergedFlip1036=
      entities996._mergedFlip1036?0:1;
    const merged1018=entities996._merged1036[
      entities996._mergedFlip1036];
    merged1018.length=0;
    let si1018=0,di1018=0;
    while(si1018<staticList1042.length||di1018<dyn1018.length){
      if(di1018>=dyn1018.length||
         (si1018<staticList1042.length&&staticList1042[si1018].y<=dyn1018[di1018].y))
        merged1018.push(staticList1042[si1018++]);
      else merged1018.push(dyn1018[di1018++]);
    }
    /* v1020 per-frame bounds cull: cell-built static pieces
       outside the real frame never blit (FPS), pieces entering
       inside the cell are already present (no pop-in) */
    /* v1035 in-place cull: filter+includes allocated a fresh
       array (and a type array per prop) every frame; live
       north gate/bridges fell to FPS3-4. Low-FPS props/NPCs
       also cull nearer there, solid bodies/collision kept. */
    let write1035=0;
    for(let read1035=0;read1035<merged1018.length;read1035++){
      const e1020=merged1018[read1035];
      if(e1020.prop1020&&low1008){
        const dx1036=hero.x-e1020.x,dy1036=hero.y-e1020.y;
        const pd1020=dx1036*dx1036+dy1036*dy1036;
        if(pd1020>1040*1040)continue; /* garden stays visible in view at low FPS */
        const ty1035=e1020.prop1020.type;
        if(pd1020>920*920&&(ty1035==='flower'||
          ty1035==='grass'||ty1035==='pebbles'))continue;
      }
      if(e1020.b1020&&!(e1020.b1020[2]>vx0&&
        e1020.b1020[0]<vx1&&e1020.b1020[3]>vy0&&
        e1020.b1020[1]<vy1))continue;
      merged1018[write1035++]=e1020;
    }
    merged1018.length=write1035;
    return merged1018;
  }
  function fixHero996(){
    if(scene!=='outside')return;
    if(!(hero.x>=24&&hero.x<=W-24&&hero.y>=24&&hero.y<=H-24)){
      hero.x=W/2;hero.y=H-860;hero.vx=0;hero.vy=0;
      if(typeof moveTarget!=='undefined')moveTarget=null;
      return;
    }
    /* v1018 never stuck on a roof/facade/fence/west bank: if
       the feet ended inside a solid, ease to nearest open
       floor (south first, like a player stepping back) */
    if(typeof entranceAnim!=='undefined'&&entranceAnim)return;
    if(!solid996(hero.x,hero.y))return;
    /* v1027 unstick is a step back, never a jump: short radius
       and the whole segment must leave the solid, so lag can
       never teleport the hero between bridges, through a rail
       or into/across the water */
    const onDeck1028=onBridge996(hero.x,hero.y);
    const inWater1028=inWater996(hero.x,hero.y);
    for(let rad=16;rad<=96;rad+=16)
      for(const dir of[[0,1],[1,0],[-1,0],[0,-1],
          [1,1],[-1,1],[1,-1],[-1,-1]]){
        const nx=hero.x+dir[0]*rad,ny=hero.y+dir[1]*rad;
        if(onDeck1028&&Math.abs(nx-hero.x)>40&&
           onBridge996(nx,ny))continue;
        if(!inWater1028&&inWater996(nx,ny))continue;
        /* v1028 segment sampled every 8px: coarse samples
           stepped through the left rail to the water edge
           and through the garden fence live */
        const steps1028=Math.max(2,Math.ceil(
          Math.hypot(nx-hero.x,ny-hero.y)/8));
        let clear1028=true;
        for(let i1028=1;i1028<=steps1028;i1028++){
          const t1028=i1028/steps1028;
          if(solid996(hero.x+(nx-hero.x)*t1028,
             hero.y+(ny-hero.y)*t1028)){clear1028=false;break}
        }
        if(nx>24&&nx<W-24&&ny>24&&ny<H-24&&clear1028){
          hero.x=nx;hero.y=ny;hero.vx=0;hero.vy=0;
          routeKey1028=''; /* keep click target, re-route */
          return;
        }
      }
    /* deep inside a body (or in the canal) the segment itself
       starts solid: rescue south to the nearest open floor,
       but never across water unless already in it, and never
       off a bridge deck sideways through its rail */
    const inWater1027=inWater996(hero.x,hero.y);
    const onDeck1027=onBridge996(hero.x,hero.y);
    for(let rad=32;rad<=176;rad+=16)
      for(const dir of[[0,1],[1,0],[-1,0],[0,-1],
          [1,1],[-1,1],[1,-1],[-1,-1]]){
        const nx=hero.x+dir[0]*rad,ny=hero.y+dir[1]*rad;
        if(!(nx>24&&nx<W-24&&ny>24&&ny<H-24))continue;
        if(solid996(nx,ny))continue;
        if(onDeck1027&&Math.abs(nx-hero.x)>40)continue;
        if(!inWater1027&&[.3,.55,.8,1].some(t1027=>
          inWater996(hero.x+(nx-hero.x)*t1027,
            hero.y+(ny-hero.y)*t1027)))continue;
        hero.x=nx;hero.y=ny;hero.vx=0;hero.vy=0;
        routeKey1028='';
        return;
      }
  }

  /* v1144 Eron 18:31 river/cobble pieces still missing live
     v1143 although the shipped chunk paint samples blue in
     tests: whatever eats the canal between chunk paint and
     screen (stale/missing chunk variant, fault frame, cover)
     can no longer hide it. The restored ground network --
     continuous promenades, every bridge connector, stone
     banks, blue water, edge stones, reeds, garden paths and
     detail, plaza -- is painted every frame AFTER the ground
     chunks and BEFORE entities, view-culled, each district
     isolated so one fault never skips the rest. Bridge decks,
     houses, fences and the hero still draw over it. */
  function drawRestored1144(vx0,vy0,vx1,vy1){
    const hit=(x0,y0,x1,y1)=>x1>vx0&&x0<vx1&&y1>vy0&&y0<vy1;
    /* view-clamped cheap opaque cobble: base + texture tint
       + sparse joints, never the chunk road-detail cost */
    /* v1147 live v1144/v1145 rectangular grass cuts and ruler
       edges where the restored network ended: every cobble
       piece now has a world-hashed wavy perimeter over a dirt
       fringe, and every join below overlaps its neighbour, so
       no straight cut or grass gap can open between pieces */
    const cobblePath1147=(x0,y0,x1,y1,pad)=>{
      const jit=(a,b)=>(((Math.imul(Math.round(a),2654435761)^
        Math.imul(Math.round(b),40503))>>>0)%15)-7;
      x.beginPath();
      for(let px=x0-pad;px<=x1+pad;px+=52){
        const py=y0-pad+jit(px,y0);
        px===x0-pad?x.moveTo(px,py):x.lineTo(px,py);}
      for(let py=y0-pad;py<=y1+pad;py+=52)
        x.lineTo(x1+pad+jit(x1,py),py);
      for(let px=x1+pad;px>=x0-pad;px-=52)
        x.lineTo(px,y1+pad+jit(px,y1));
      for(let py=y1+pad;py>=y0-pad;py-=52)
        x.lineTo(x0-pad+jit(x0,py),py);
      x.closePath();};
    const cobble1144=(x0,y0,x1,y1)=>{
      x.save();
      cobblePath1147(x0,y0,x1,y1,30);
      x.fillStyle='rgba(122,96,58,.34)';x.fill();
      cobblePath1147(x0,y0,x1,y1,15);
      x.fillStyle='rgba(133,106,64,.30)';x.fill();
      cobblePath1147(x0,y0,x1,y1,0);x.clip();
      x.fillStyle='#9c8464';x.fillRect(x0-24,y0-24,
        x1-x0+48,y1-y0+48);
      x.globalAlpha=.55;
      try{fillTex996(x,texture996('stone'),
        x0-60,y0-60,x1+60,y1+60)}catch(e){}
      x.globalAlpha=1;x.strokeStyle='rgba(84,66,38,.35)';
      x.lineWidth=3;x.setLineDash([26,18]);
      for(let px=Math.floor(x0/92)*92;px<x1;px+=92){
        x.beginPath();x.moveTo(px,y0);x.lineTo(px,y1);x.stroke()}
      for(let py=Math.floor(y0/92)*92;py<y1;py+=92){
        x.beginPath();x.moveTo(x0,py);x.lineTo(x1,py);x.stroke()}
      x.restore()};
    const lane1144=(x0,x1,cy,h)=>{
      /* v1180 live rectangular cuts: clamping the cobble shape
         to the tile/view made an end-cap at every tile border.
         Draw the whole lane; the tile canvas clips it. */
      cobble1144(Math.min(x0,x1),cy-h,Math.max(x0,x1),cy+h)};
    const path1144=(cx,y0,y1,h0,h1)=>{
      cobble1144(cx-Math.max(h0,h1),Math.min(y0,y1),
        cx+Math.max(h0,h1),Math.max(y0,y1))};
    for(let d=1;d<=10;d++){
      const r=rect996(d);
      if(!hit(r.x-80,r.y-80,r.x+r.w+80,r.y+r.h+80))continue;
      try{
        const p=plaza996(d);
        if(hit(p.x-520,p.y-300,p.x+520,p.y+300)){
          x.save();plazaPath1008(x,p.x,p.y,552,326);
          x.fillStyle='rgba(122,96,58,.30)';x.fill();
          plazaPath1008(x,p.x,p.y,536,313);
          x.fillStyle='rgba(133,106,64,.26)';x.fill();
          x.restore();
          stonePlaza1008(x,p.x,p.y,520,300,vx0,vy0,vx1,vy1);
          lane1144(r.x+1370,p.x-180,p.y,34,42);
          lane1144(p.x+180,r.x+2726,p.y,42,34);
        }
        /* garden centre paths + tended detail, every quarter */
        for(let q=1;q<=5;q++){
          const cy=r.y+CENTERS[q-1];
          for(const gx of[r.x+1370,r.x+2726]){
            if(!hit(gx-340,cy-240,gx+340,cy+240))continue;
            path1144(gx,cy-335,cy+335,38,38);
            lane1144(gx-450,gx+450,cy,30,30);
            for(let i=0;i<46;i++){
              const h=(Math.imul(gx+i*131,2654435761)^
                Math.imul(cy+i*17,40503))>>>0;
              const fx=gx-320+(h%640),fy=cy-215+((h>>7)%430);
              if(Math.abs(fx-gx)<52||Math.abs(fy-cy)<44)continue;
              if(fx<vx0||fx>vx1||fy<vy0||fy>vy1)continue;
              x.save();
              if(h%3===0){x.fillStyle='rgba(167,157,140,.9)';
                x.beginPath();x.ellipse(fx,fy,7,4,0,0,7);x.fill();}
              else{x.fillStyle=['#e88bb0','#ffd75e','#c9a7eb',
                '#ffffff'][h%4];
                for(let pt=0;pt<5;pt++){const aa=pt/5*6.283;
                  x.beginPath();x.ellipse(fx+Math.cos(aa)*5,
                    fy+Math.sin(aa)*4,4.4,3.2,aa,0,7);x.fill();}
                x.fillStyle='#f2b134';x.beginPath();
                x.arc(fx,fy,3,0,7);x.fill();}
              x.restore();
            }
          }
        }
        if(!WATER_DISTRICTS.has(d))continue;
        const cy=r.y+CANAL_Y;
        if(!hit(r.x,cy-820,r.x+r.w,cy+820))continue;
        /* continuous promenades join every bridge and street */
        for(const side of[-1,1])
          lane1144(r.x-70,r.x+DW+70,cy+side*122,42,42);
        /* every bridge connector, opaque, street to deck */
        for(const bx of BRIDGES1011){
          const bg=bridgeGeom1011(bx);
          const garden=bx===1370||bx===2726;
          const reach=(garden?765:bx===2048?640:470)+90;
          if(!hit(r.x+bx-120,cy-reach,r.x+bx+120,cy+reach))
            continue;
          const apHalf=bg.rail-8;
          path1144(r.x+bx,cy-bg.len/2+18,cy-reach,
            apHalf,garden?52:76);
          path1144(r.x+bx,cy+bg.len/2-18,cy+reach,
            apHalf,garden?52:76);
        }
        for(const sx of[-238,238]){
          path1144(r.x+DW/2+sx,cy-140,p.y+230,40,46);
          path1144(r.x+DW/2+sx,cy+140,
            r.y+CENTERS[3]+330,40,46);
        }
        if(!hit(r.x,cy-190,r.x+r.w,cy+190))continue;
        /* stone bank then blue water, unconditional: colour
           first, texture only a tint, broken texture safe */
        const band1144=(extra,tex)=>{
          x.save();x.beginPath();
          const bx0=r.x,bx1=r.x+r.w; /* v1180 full band, tile clips, no border cut */
          for(let px=bx0;px<=bx1;px+=64){
            const py=cy-canalHalf997(px,d)-extra-
              (extra?5*Math.sin(px*.017+d):0);
            px===bx0?x.moveTo(px,py):x.lineTo(px,py);
          }
          for(let px=bx1;px>=bx0;px-=64)
            x.lineTo(px,cy+canalHalf997(px,d)+extra+
              (extra?5*Math.sin(px*.015+d*2):0));
          x.closePath();x.clip();
          if(tex==='water'){
            const wg=x.createLinearGradient&&
              x.createLinearGradient(0,cy-70,0,cy+70);
            if(wg&&wg.addColorStop){
              wg.addColorStop(0,'#17649f');
              wg.addColorStop(.5,'#2f9fe0');
              wg.addColorStop(1,'#155a92');
              x.fillStyle=wg;
            }else x.fillStyle='#1f7fc0';
          }else x.fillStyle='#8d8577';
          x.fillRect(bx0,cy-120,bx1-bx0,240);
          x.globalAlpha=tex==='water'?.16:.55;
          try{fillTex996(x,texture996(tex),
            bx0,cy-120,bx1,cy+120)}catch(e){}
          x.globalAlpha=1;x.restore();
        };
        band1144(28,'stone');
        band1144(0,'water');
        /* edge stones, reeds, flow light, bank detail */
        for(let px=Math.max(r.x,Math.floor(vx0/56)*56);
            px<Math.min(r.x+r.w,vx1);px+=56){
          const h=(Math.imul(px,2654435761)^
            Math.imul(d,40503))>>>0;
          const lx=px-r.x;
          const nearDeck=BRIDGES1011.some(bx=>
            Math.abs(lx-bx)<150);
          x.save();
          for(const side of[-1,1]){
            const ey=cy+side*(canalHalf997(px,d)+16);
            x.fillStyle=h%2?'#a79d8c':'#8d8577';
            x.beginPath();
            x.moveTo(px-16,ey+5);x.lineTo(px-7,ey-7);
            x.lineTo(px+8,ey-8);x.lineTo(px+17,ey+3);
            x.lineTo(px+4,ey+9);x.closePath();x.fill();
            x.strokeStyle='rgba(62,54,42,.55)';x.lineWidth=2;
            x.stroke();
            if(!nearDeck&&h%2===0){
              x.strokeStyle=side<0?'#4d7a35':'#5d8a3c';
              x.lineWidth=3;x.lineCap='round';
              for(let i=0;i<4;i++){
                const rx2=px-20+i*13+(h>>(i*3))%7;
                const tip=ey+side*6-side*(26+(h>>(i+4))%14);
                x.beginPath();x.moveTo(rx2,ey+side*8);
                x.quadraticCurveTo(rx2+3,ey-side*10,
                  rx2+((h>>(i+7))%9)-4,tip);x.stroke();
                x.fillStyle='#6e4c28';
                x.fillRect(rx2+((h>>(i+7))%9)-6,tip-6,5,12);}
            }
            if(h%3===0){
              x.fillStyle=['#e88bb0','#ffd75e','#ffffff'][h%3];
              x.beginPath();x.arc(px+22,ey+side*26,4.5,0,7);
              x.fill();}
          }
          x.fillStyle='rgba(220,245,255,.30)';
          const fy=cy+((h>>9)%56)-28;
          x.beginPath();x.moveTo(px-30,fy);x.lineTo(px+16,fy-3);
          x.lineTo(px+34,fy+1);x.lineTo(px-12,fy+4);
          x.closePath();x.fill();
          x.restore();
        }
      }catch(e){}
    }
    x.globalAlpha=1;
  }

  /* v1173 live walking FPS14-34 outside: the v1149 restored
     cache was one view+1280px canvas rebuilt synchronously
     every 384px of movement -- the whole river/cobble/garden
     network repainted inside a walk frame. It is now cached
     in world-aligned 1024px tiles like the ground chunks:
     walking builds only the one new tile entering the view,
     every other tile blits. Each tile renders with a 64px
     overlap margin and blits its centre, so wavy cobble
     edges, reeds and flowers crossing a tile border are
     covered by the neighbour tile -- no rectangular cut.
     First frame builds every visible tile complete. */
  const restoredTiles1173=new Map();
  function drawRestoredCached1149(vx0,vy0,vx1,vy1){
    const texReady=!!(texture996('stone')&&texture996('water'));
    x.save();x.imageSmoothingEnabled=true;
    x.imageSmoothingQuality=pieceSmoothing1120();
    for(let tx=Math.floor(vx0/1024)*1024;tx<vx1;tx+=1024)
      for(let ty=Math.floor(vy0/1024)*1024;ty<vy1;ty+=1024){
        const key1173=tx+','+ty+'|'+(texReady?1:0);
        let tile1173=restoredTiles1173.get(key1173);
        if(tile1173){restoredTiles1173.delete(key1173);
          restoredTiles1173.set(key1173,tile1173);}
        else{
          tile1173=document.createElement('canvas');
          tile1173.width=tile1173.height=1152;
          const g=tile1173.getContext('2d');
          g.setTransform(1,0,0,1,-(tx-64),-(ty-64));
          const mainX1173=x;x=g;
          try{drawRestored1144(tx-64,ty-64,tx+1088,ty+1088)}
          finally{x=mainX1173}
          restoredTiles1173.set(key1173,tile1173);
          while(restoredTiles1173.size>36)
            restoredTiles1173.delete(
              restoredTiles1173.keys().next().value);
        }
        x.drawImage(tile1173,64,64,1024,1024,tx,ty,1024,1024);
      }
    x.restore();
  }

  if(typeof drawOutside==='function'){
    const prevDraw996=drawOutside;
    drawOutside=function(cam){
      if(scene!=='outside')return prevDraw996(cam);
      fixHero996();labelSeen999.clear();labelBoxes1018.length=0;
      /* v1118 screen/world zoom for label collision boxes */
      try{const cw1118=(x.canvas&&(x.canvas.clientWidth||
        x.canvas.width/(typeof DPR!=='undefined'?DPR:1)))||0;
        if(cw1118>0&&cam&&cam.viewW)
          labelZoom1118=Math.max(.4,Math.min(2.5,cw1118/cam.viewW));
      }catch(e){}
      /* v1031 hero name plate bypassed label999, so quarter label drew over it: reserve its row first */
      pushLabelBox1041(hero.x,hero.y-100-bridgeLift1025(hero.x,hero.y),190/labelZoom1118);
      if(typeof entranceAnim!=='undefined'&&!entranceAnim&&
         typeof heroAlpha!=='undefined')heroAlpha=1;
      /* v1009 pill/minimap never disagree across a seam: sync
         from the hero every frame, not only on minimap redraw */
      try{syncPlacePill1008(districtAt996(hero.x,hero.y),
        quarterAt996(hero.x,hero.y))}catch(e){}
      cam=cam||{};
      const camX=cam.x==null?hero.x:cam.x;
      const camY=cam.y==null?hero.y:cam.y;
      const vx0=camX-(cam.viewW||1600)/2-96;
      const vx1=camX+(cam.viewW||1600)/2+96;
      const vy0=camY-(cam.viewH||1200)/2-128;
      const vy1=camY+(cam.viewH||1200)/2+128;
      x.save();
      try{drawGround996(vx0,vy0,vx1,vy1)}catch(e){
        /* v1143 fault frame paints the exact old ground
           direct; NEVER flat green over river/cobble/hero */
        x.globalAlpha=1;
        try{renderGround996(x,vx0,vy0,vx1,vy1)}catch(_e){}
      }
      x.restore();x.globalAlpha=1;
      /* v1144 restored river/cobble network over the chunks,
         under every entity: live v1143 bridges stood on grass */
      /* v1149 Eron 18:55 FPS/smoothness dropped a lot outside:
         the restored river/cobble network repainted every
         frame (wavy paths, pattern fills, joints, reeds,
         garden detail). It is static, so it now renders once
         into a camera-cell cache canvas with 448px margin and
         blits per frame; rebuild only when the view leaves
         the cached bounds, the view size changes, or textures
         arrive. Cache bounds always cover the full view plus
         margin, so no rectangular cut or green cover can open
         during movement (the v1140 margin bug), and the first
         frame builds synchronously complete. */
      try{drawRestoredCached1149(vx0,vy0,vx1,vy1)}catch(e){
        try{drawRestored1144(vx0,vy0,vx1,vy1)}catch(_e){}}
      x.globalAlpha=1;
      viewBox1028=[vx0+96,vx1-96,vy0+128,vy1-128];
      const ents=entities996({x:camX,y:camY,
        viewW:cam.viewW||1600,viewH:cam.viewH||1200});
      deferBanners1117=true;bannerQueue1117.length=0;
      deferBody1118=true;bodyQueue1118.length=0;
      signQueue1118.length=0;
      for(const e of ents){ /* v1040 save/restore per entity was outside FPS cost; every outside piece self-isolates, only clip-risk plaza pieces keep isolation */
        if(e.iso1040)x.save();
        try{e.f()}catch(err){}
        if(e.iso1040){try{x.restore()}catch(_e){}}
        if(x.globalAlpha!==1)x.globalAlpha=1;
        if(x.globalCompositeOperation!=='source-over')
          x.globalCompositeOperation='source-over';
        if(x.shadowBlur)x.shadowBlur=0; /* v1033 FPS state resets only when changed */
      }
      /* v1117 banners last: body plates already claimed
         their exact rows during the entity pass */
      deferBody1118=false;flushBody1118();
      deferBanners1117=false;
      for(const b1117 of bannerQueue1117)
        try{label999(b1117[0],b1117[1],b1117[2],b1117[3],
          b1117[4],b1117[5])}catch(e){}
      bannerQueue1117.length=0;
      /* v1028 destination ring complete over the ground:
         drawn under entities it was stretched/clipped by
         fence, rail and foundation live */
      if(typeof moveTarget!=='undefined'&&moveTarget&&
         !(typeof joyVec!=='undefined'&&joyVec&&
           (joyVec.x||joyVec.y))){
        let dest=moveTarget;
        while(dest.final)dest=dest.final;
        /* v1039 live v1033 double gold ring separate above
           head/waist: destination ring hides once hero is
           essentially there, never a second floating ring */
        if(dest.x>vx0&&dest.x<vx1&&dest.y>vy0&&dest.y<vy1&&
           dist(hero.x,hero.y,dest.x,dest.y)>96)
          rideBridge1026(dest.x,dest.y,
            ()=>destRing1109(dest.x,dest.y));
      }
      if(typeof drawMini==='function'&&
         window.__outsideMiniScene996!=='outside'){
        window.__outsideMiniScene996='outside';
        try{drawMini()}catch(e){}
      }
    };
  }

  /* ---- collision: only drawn footprints ---- */
  function segDist996(px,py,x0,y0,x1,y1){
    const ex=x1-x0,ey=y1-y0,L2=ex*ex+ey*ey;
    let t=L2?((px-x0)*ex+(py-y0)*ey)/L2:0;
    t=Math.max(0,Math.min(1,t));
    const dx=px-(x0+ex*t),dy=py-(y0+ey*t);
    return dx*dx+dy*dy;
  }
  function fenceSolid996(px,py,q,wideGate1008,backGate1010,
      canalSide1020){
    const gate1008=wideGate1008?132:80;
    const frontY1020=q.y+(canalSide1020==='front'?170:250);
    const backY1020=q.y+(canalSide1020==='back'?-240:-360);
    const seg=(x0,y0,x1,y1)=>segDist996(px,py,x0,y0,x1,y1)<144; /* v1179 radius12 = drawn post/rail face, was16 invisible band */
    /* v1039 collision edge = drawn gate-post inner edge:
       segment radius 16 used to eat 16px of the visible gate
       opening and read as an invisible fence at west bridge */
    /* v1128 live east walked through fence/sign at the gate:
       drawn gate post centre is at +-gate1008 (20 wide) but the
       collision segment ended at gate+16 with radius 16, so the
       hero point passed through the drawn post. Segment now ends
       8px inside the post centre; opening = drawn inner edges. */
    const back1010=backGate1010?
      seg(q.x-400,backY1020,q.x-136,backY1020)||
      seg(q.x+136,backY1020,q.x+400,backY1020): /* v1179 back gate opening = drawn post inner edges +-124 */
      seg(q.x-400,backY1020,q.x+400,backY1020);
    return back1010||
      seg(q.x-400,backY1020,q.x-400,frontY1020)||
      seg(q.x+400,backY1020,q.x+400,frontY1020)||
      seg(q.x-400,frontY1020,q.x-gate1008-2,frontY1020)||
      seg(q.x+gate1008+2,frontY1020,q.x+400,frontY1020); /* v1179 front gate opening = drawn gate-post inner edges, no 14px invisible fence each side */
  }
  function bodySolid996(px,py,cx,base,w,h,ex){
    /* v1001 footprint only, city method: the old full-height
       solid stopped the hero with feet on the roof/facade */
    return Math.abs(px-cx)<w*.44&&
      py>base-118&&py<base+8&&
      !(Math.abs(px-ex)<42&&py>base-18);
  }
  const solidMemo1009=new Map();let solidFrame1009=-1;
  function solid996(px,py){
    /* v1009 direct probes (swept move, click routing) share the
       per-frame memo solidAt already had: one scan per point */
    const frame1009=typeof _frame919!=='undefined'?_frame919:
      Math.floor(Date.now()/16);
    if(frame1009!==solidFrame1009){
      solidFrame1009=frame1009;solidMemo1009.clear();}
    const key1009=Math.round(px*2)+','+Math.round(py*2);
    const hit1009=solidMemo1009.get(key1009);
    if(hit1009!==undefined)return hit1009;
    const result1009=solidScan1009(px,py);
    if(solidMemo1009.size>2400)solidMemo1009.clear();
    solidMemo1009.set(key1009,result1009);
    return result1009;
  }
  function solidScan1009(px,py){
    if(px<24||py<24||px>W-24||py>H-24)return true;
    if(inWater996(px,py))return true;
    /* bridge rails where drawn, deck centre open */
    {
      const d=districtAt996(px,py);
      if(bridgeReady996()&&WATER_DISTRICTS.has(d)){
        const r=rect996(d),cy=r.y+CANAL_Y;
        for(const bx of BRIDGES1011){
          const bg=bridgeGeom1011(bx);
          if(Math.abs(Math.abs(px-(r.x+bx))-bg.rail)<16&&
             Math.abs(py-cy)<bg.len/2-24)return true; /* entry funnel corners+promenade+centre open */
          /* v1021 rail collision ends where the drawn rail
             ends: south/north entry corners stay open */
        }
      }
    }
    for(const d of nearDistricts996(px,py,760)){
      const r=rect996(d);
      for(const p of memo997('entrPlazaProps'+d,
        ()=>entranceProps996(d).concat(plazaProps996(d))))
        if(p.r>0 /* v1179 fallback prop is drawn before atlas, so its footprint collides too */&&Math.abs(px-p.x)<90&&
           Math.abs(py-p.y)<90&&dist(px,py,p.x,p.y)<p.r)
          return true;
      const plaza=plaza996(d);
      if(((px-plaza.x)/70)**2+((py-plaza.y)/36)**2<1)
        return true;
      for(const q of quartersNear996(d,py)){
        for(const p of props996(d,q))
          if(p.r>0 /* v1179 fallback prop is drawn before atlas, so its footprint collides too */&&Math.abs(px-p.x)<90&&
             Math.abs(py-p.y)<90&&
             dist(px,py,p.x,p.y)<p.r)return true;
        const a=hall996(d,q);
        if(newReady1000()&&
           bodySolid996(px,py,a.x,a.baseY,a.w,a.h,a.ring.x))
          return true;
        if(typeof canonicalPlots959==='function')
          for(const pp of canonicalPlots959(d)){
            const pos=plotPos996(d,pp);
            if(Math.abs(pos.y-(r.y+CENTERS[q-1]))>1)continue;
            if(Math.abs(px-pos.x)>560||
               Math.abs(py-pos.y)>560)continue;
            const q3Solid1020=WATER_DISTRICTS.has(d)&&
              Math.abs(pos.y-(r.y+CENTERS[2]))<1;
            const q4Solid1020=WATER_DISTRICTS.has(d)&&
              Math.abs(pos.y-(r.y+CENTERS[3]))<1;
            if(fenceSolid996(px,py,pos,q3Solid1020||q4Solid1020,
               q4Solid1020,
               q3Solid1020?'front':q4Solid1020?'back':null))
              return true;
            const st=plotState996(d,pp);
            if(st.type<=0){ /* v1179 empty-plot sign posts solid where drawn, board path beside open */
              const signDy1179=q3Solid1020?96:196;
              if(((px>pos.x+138&&px<pos.x+149)||
                  (px>pos.x+192&&px<pos.x+203))&&
                 py>pos.y+signDy1179+28&&
                 py<pos.y+signDy1179+90)return true;
            }
            for(const pr of yardProps1002(d,pp,pos,st.type>0))
              if(pr.r>0 /* v1179 yard fallback drawn, footprint collides */&&Math.abs(px-pr.x)<90&&
                 Math.abs(py-pr.y)<90&&
                 dist(px,py,pr.x,pr.y)<pr.r)return true;
            if(st.type>0){
              const cx=pos.x+st.place,base=pos.y+36;
              const stage1006=st.building&&
                typeof S!=='undefined'&&S.houseBuild?
                Math.min(5,(S.houseBuild.stage||0)+1):5;
              if(newReady1000()&&stageSolid1006(px,py,
                 st.type,stage1006,cx,base))
                return true;
            }
          }
      }
    }
    const TX=W/2-800,TY=H-1080,WX=W/2+820,WY=H-1080;
    {
      const tg=geom996(13);
      if(newReady1000()&&bodySolid996(px,py,TX-30,TY,tg.w,tg.h,
        TX-30+(tg.entrance-.5)*tg.w))return true;
    }
    {
      const geo=geom996(14);
      if(newReady1000()&&bodySolid996(px,py,WX,WY,geo.w,geo.h,
        WX+(geo.entrance-.5)*geo.w))return true;
    }
    if(newReady1000()&&Math.abs(px-W/2)>=80&&
       Math.abs(px-W/2)<geom996(16).w*.44&&
       py>H-518&&py<H-392)return true;
    /* v1122 brazier bowls + notice posts solid exactly where drawn */
    for(const bp1122 of[[W/2-300,H-1108],[W/2+300,H-1108],
      [TX-270,TY-28],[TX+250,TY-28],[WX-270,WY-28],[WX+270,WY-28]])
      if(dist(px,py,bp1122[0],bp1122[1])<30)return true;
    /* v1128 notice footprint = drawn board+posts exactly (was a
       140x92 invisible wall); bridge sign posts solid where drawn
       (live east passed through the sign) */
    if(Math.abs(px-(W/2+560))<62&&py>H-1078&&py<H-986)
      return true;
    /* v1137 lake pieces solid exactly where drawn: shrine base,
       notice posts, boat hull, dock posts; deck centre open */
    if(Math.abs(px-1640)<86&&py>2096&&py<2148)return true;
    if(dist(px,py,951,2126)<15||dist(px,py,1049,2126)<15)return true;
    if(((px-1162)/96)**2+((py-2348)/30)**2<1)return true;
    if(dist(px,py,954,2330)<16||dist(px,py,1046,2330)<16)return true;
    /* v1138 falls pieces solid exactly where drawn: gazebo base,
       notice posts, cliff shoulders, deck posts; deck centre open */
    if(Math.abs(px-5736)<92&&py>2096&&py<2148)return true;
    if(dist(px,py,5047,2126)<15||dist(px,py,5145,2126)<15)return true;
    if(Math.abs(px-5096)>52&&Math.abs(px-5096)<98&&py>2080&&py<2330)return true;
    if(dist(px,py,5050,2290)<16||dist(px,py,5142,2290)<16)return true;
    /* v1151 mine pieces solid exactly where drawn: hill face,
       cart, sign posts, forge; rail centre walkable */
    if(Math.abs(px-9832)<140&&py>1960&&py<2148)return true;
    if(Math.abs(px-9460)<54&&py>2128&&py<2204)return true;
    if(dist(px,py,9143,2126)<15||dist(px,py,9241,2126)<15)return true;
    if(Math.abs(px-10036)<56&&py>1996&&py<2116)return true;
    /* v1152 ruins pieces solid exactly where drawn: cave face,
       arch columns (centre open), sign posts, rubble; path open */
    if(Math.abs(px-13988)<140&&py>1960&&py<2148)return true;
    if(Math.abs(Math.abs(px-13684)-96)<30&&py>1920&&py<2116)return true;
    if(dist(px,py,13239,2126)<15||dist(px,py,13337,2126)<15)return true;
    if(Math.abs(px-13556)<58&&py>2068&&py<2128)return true;
    if(Math.abs(px-13836)<58&&py>2190&&py<2250)return true;
    if(Math.abs(px-14196)<58&&py>2178&&py<2238)return true;
    /* v1153 farm pieces solid exactly where drawn: windmill
       tower (door step open), sign posts, scarecrow post, hay
       bales, trough; wheat rows walkable */
    if(Math.abs(px-18132)<78&&Math.abs(px-18132)>30&&py>1930&&py<2128)return true;
    if(dist(px,py,17335,2126)<15||dist(px,py,17433,2126)<15)return true;
    if(dist(px,py,17636,2096)<16)return true;
    if(Math.abs(px-17452)<54&&py>2012&&py<2080)return true;
    if(Math.abs(px-17956)<54&&py>2232&&py<2300)return true;
    if(Math.abs(px-18292)<54&&py>2174&&py<2242)return true;
    if(Math.abs(px-18336)<80&&py>2044&&py<2100)return true;
    /* v1154 shore pieces solid exactly where drawn: lighthouse
       tower (door step open), sign posts, boat hull, crates, net
       posts; pier deck and sandy shore walkable, water beside closed */
    if(Math.abs(px-1736)<70&&Math.abs(px-1736)>28&&py>5984&&py<6182)return true;
    if(dist(px,py,951,6180)<15||dist(px,py,1049,6180)<15)return true;
    if(Math.abs(px-1252)<80&&py>6346&&py<6406)return true;
    if(Math.abs(px-1468)<40&&py>6074&&py<6138)return true;
    if(Math.abs(px-1544)<40&&py>6098&&py<6162)return true;
    if(Math.abs(px-1392)<40&&py>6106&&py<6170)return true;
    if(dist(px,py,1552,6290)<14||dist(px,py,1688,6290)<14)return true;
    /* v1155 mill pieces solid exactly where drawn: mill house
       walls (door step open), waterwheel, sign posts, flour
       sacks, grain cart; millrace foam edge walkable */
    if(Math.abs(px-5736)<106&&Math.abs(px-5736)>30&&py>6022&&py<6182)return true;
    if(dist(px,py,5886,6254)<80)return true;
    if(dist(px,py,5047,6180)<15||dist(px,py,5145,6180)<15)return true;
    if(Math.abs(px-5604)<30&&py>6162&&py<6216)return true;
    if(Math.abs(px-5644)<30&&py>6178&&py<6232)return true;
    if(Math.abs(px-5850)<30&&py>6170&&py<6224)return true;
    if(Math.abs(px-5412)<76&&py>6112&&py<6186)return true;
    /* v1156 watchtower pieces solid exactly where drawn: tower
       walls (door step open), sign posts, targets, rack, crates */
    if(Math.abs(px-9832)<90&&Math.abs(px-9832)>30&&py>5980&&py<6184)return true;
    if(dist(px,py,9143,6180)<15||dist(px,py,9241,6180)<15)return true;
    if(dist(px,py,9560,6100)<26||dist(px,py,9660,6136)<26)return true;
    if(Math.abs(px-10060)<62&&py>6060&&py<6156)return true;
    if(Math.abs(px-9760)<38&&py>6180&&py<6242)return true;
    if(Math.abs(px-9840)<38&&py>6206&&py<6268)return true;
    /* v1157 luminous garden solid exactly where drawn: moon
       gate feet (centre open), sign posts, lanterns, light trees */
    if(Math.abs(Math.abs(px-13928)-106)<26&&py>6110&&py<6186)return true;
    if(dist(px,py,13239,6180)<15||dist(px,py,13337,6180)<15)return true;
    if(Math.abs(px-13780)<28&&py>6130&&py<6200)return true;
    if(Math.abs(px-14080)<28&&py>6130&&py<6200)return true;
    if(dist(px,py,13380,6056)<24||dist(px,py,14460,6064)<24)return true;
    /* v1158 ash crown solid exactly where drawn: monument base,
       sign posts, ash trees, vents, braziers; cracked ring open */
    if(Math.abs(px-18024)<132&&py>6100&&py<6190)return true;
    if(dist(px,py,17335,6180)<15||dist(px,py,17433,6180)<15)return true;
    if(dist(px,py,17560,6072)<24||dist(px,py,18480,6080)<24)return true;
    if(Math.abs(px-17740)<54&&py>6172&&py<6224)return true;
    if(Math.abs(px-18310)<54&&py>6180&&py<6232)return true;
    if(dist(px,py,17860,6132)<32||dist(px,py,18188,6132)<32)return true;
    if(dist(px,py,W/2+181,H-1404)<15||
       dist(px,py,W/2+241,H-1404)<15)return true;
    if(Math.abs(px-W/2)<900&&Math.abs(py-H/2)<700){
      if(((px-W/2)/132)**2+((py-(H/2+54))/58)**2<1)
        return true;
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        const sx=W/2+Math.cos(a)*520;
        const sy=H/2+Math.sin(a)*360;
        if(Math.abs(px-sx)<112&&py>sy+16&&py<sy+80)
          return true;
      }
    }
    for(const n of npcNear996(560)){
      const dx=px-n.x,dy=py-n.y;
      if(dx*dx+dy*dy<441)return true;
    }
    const bn=builder996();
    if(bn&&Math.abs(px-bn.home)<260&&
       Math.abs(py-bn.homeY)<260){
      if(typeof npcState==='function'){
        const st=npcState(bn);bn.x=st.x;bn.y=st.y;
      }
      if(dist(px,py,bn.x,bn.y)<21)return true;
    }
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid996=solidAt;
    const memo996=new Map();let memoFrame996=-1;
    solidAt=function(px,py){
      if(scene!=='outside')return prevSolid996(px,py);
      const frame=typeof _frame919!=='undefined'?
        _frame919:Math.floor(Date.now()/16);
      if(frame!==memoFrame996){
        memoFrame996=frame;memo996.clear();
      }
      const key=Math.round(px*2)+','+Math.round(py*2);
      const hit=memo996.get(key);
      if(hit!==undefined)return hit;
      let result=false;
      try{result=solid996(px,py)}catch(e){result=false}
      if(memo996.size>1600)memo996.clear();
      memo996.set(key,result);
      return result;
    };
  }

  /* v1179 click on outside building body/roof goes to its
     entrance front (city method), never spiral-retargets
     behind the body onto the roof band; water/fence clicks
     keep nearest-free retarget, deck click stays deck. */
  if(typeof freeTarget552==='function'){
    const prevFree1179=freeTarget552;
    freeTarget552=function(px,py){
      if(typeof scene==='undefined'||scene!=='outside')
        return prevFree1179(px,py);
      const bodies1179=[];
      for(const d1179 of nearDistricts996(px,py,900))
        for(let q1179=1;q1179<=5;q1179++){
          const a1179=hall996(d1179,q1179);
          bodies1179.push([a1179.x,a1179.baseY,a1179.w,
            a1179.h,a1179.ring.x,a1179.ring.y+54]);
          if(typeof canonicalPlots959==='function')
            for(const pp1179 of canonicalPlots959(d1179)){
              const pos1179=plotPos996(d1179,pp1179);
              if(Math.abs(pos1179.y-
                 (rect996(d1179).y+CENTERS[q1179-1]))>1)continue;
              const st1179=plotState996(d1179,pp1179);
              if(st1179.type>0){
                const geo1179=geom996(st1179.type);
                const cx1179=pos1179.x+st1179.place;
                bodies1179.push([cx1179,pos1179.y+36,geo1179.w,
                  geo1179.h,
                  cx1179+(geo1179.entrance-.5)*geo1179.w,
                  pos1179.y+88]);
              }
            }
        }
      bodies1179.push([W/2-830,H-1080,geom996(13).w,
        geom996(13).h,W/2-830+(geom996(13).entrance-.5)*
        geom996(13).w,H-1080+54]);
      bodies1179.push([W/2+820,H-1080,geom996(14).w,
        geom996(14).h,W/2+820+(geom996(14).entrance-.5)*
        geom996(14).w,H-1080+54]);
      bodies1179.push([W/2,H-400,geom996(16).w,geom996(16).h,
        W/2,H-400+54]);
      for(const b1179 of bodies1179)
        if(Math.abs(px-b1179[0])<b1179[2]/2&&
           py>b1179[1]-b1179[3]&&py<b1179[1]+64){
          for(const dy1179 of[0,54,110,180])
            if(!solid996(b1179[4],b1179[5]+dy1179))
              return{x:b1179[4],y:b1179[5]+dy1179};
          return{x:b1179[4],y:b1179[5]};
        }
      return prevFree1179(px,py);
    };
  }
  /* v1028 click route on current truth only: live click on
     deck made no move and plaza was unreachable because the
     straight line pushed a fence/hall/canal forever. Route
     through real plot gates, bridge landings and hall
     bypass lanes; every edge is sampled against solid996. */
  let routeKey1028='';
  function segClear1028(a,b){
    const d=Math.hypot(b.x-a.x,b.y-a.y);
    const steps=Math.max(2,Math.ceil(d/12)); /* v1039 28px samples jumped a 16px fence line and routed into it */
    for(let i=1;i<steps;i++){
      const t=i/steps,px=a.x+(b.x-a.x)*t,py=a.y+(b.y-a.y)*t;
      if(Math.hypot(px-a.x,py-a.y)<12||
         Math.hypot(px-b.x,py-b.y)<12)continue;
      if(solid996(px,py))return false;
    }
    return true;
  }
  function route1028(){
    if(typeof moveTarget==='undefined'||!moveTarget||
       moveTarget.route1028)return;
    let dest=moveTarget;
    while(dest.final)dest=dest.final;
    const key=Math.round(dest.x)+','+Math.round(dest.y)+'|'+
      Math.floor(hero.x/256)+','+Math.floor(hero.y/256);
    if(key===routeKey1028)return;
    routeKey1028=key;
    const start={x:hero.x,y:hero.y};
    if(Math.hypot(dest.x-start.x,dest.y-start.y)<100||
       segClear1028(start,dest))return;
    const nodes=[start,{x:dest.x,y:dest.y}];
    const add=(x,y)=>{if(x>40&&x<W-40&&y>40&&y<H-40&&
      !solid996(x,y))nodes.push({x,y})};
    const minX=Math.min(start.x,dest.x)-900,
      maxX=Math.max(start.x,dest.x)+900,
      minY=Math.min(start.y,dest.y)-900,
      maxY=Math.max(start.y,dest.y)+900;
    const nearNode=(x,y)=>x>minX&&x<maxX&&y>minY&&y<maxY;
    for(let d=1;d<=10;d++){
      const r=rect996(d);
      if(r.x+r.w<minX||r.x>maxX||r.y+r.h<minY||r.y>maxY)
        continue;
      const cy=r.y+CANAL_Y;
      for(const bx of BRIDGES1011){
        const bg=bridgeGeom1011(bx),px=r.x+bx;
        if(!nearNode(px,cy))continue;
        add(px,cy-bg.len/2-76);add(px,cy);
        add(px,cy+bg.len/2+76);
      }
      const plaza=plaza996(d);
      if(nearNode(plaza.x,plaza.y))add(plaza.x,plaza.y+120);
      for(let q=1;q<=5;q++){
        const a=hall996(d,q);
        if(nearNode(a.x,a.baseY)){
          add(a.ring.x,a.ring.y+70);
          add(a.x-238,a.baseY+130);add(a.x+238,a.baseY+130);
          add(a.x-238,a.baseY-a.h-70);
          add(a.x+238,a.baseY-a.h-70);
        }
        const qe=quarterEntrance996(d,q);
        if(nearNode(qe.x,qe.y))add(qe.x,qe.y+70);
      }
      if(typeof canonicalPlots959==='function')
        for(const pp of canonicalPlots959(d)){
          const q=plotPos996(d,pp);
          if(!nearNode(q.x,q.y))continue;
          const q3=Math.abs(q.y-(r.y+CENTERS[2]))<1;
          const q4=Math.abs(q.y-(r.y+CENTERS[3]))<1;
          const frontY=q.y+(q3?170:250);
          const backY=q.y+(q4?-240:-360);
          add(q.x,frontY+92);add(q.x,frontY-92);
          if(q4){add(q.x,backY-92);add(q.x,backY+92)}
        }
    }
    /* v1039 live click path stuck behind workshop/fence:
       civic bodies and the district-8 detour are route nodes */
    {
      const TX1039=W/2-800,TY1039=H-1080,
        WX1039=W/2+820,WY1039=H-1080;
      for(const [cx1039,cy1039] of
        [[TX1039-30,TY1039],[WX1039,WY1039],[W/2,H-400]]){
        add(cx1039-330,cy1039+150);add(cx1039+330,cy1039+150);
        add(cx1039-330,cy1039-330);add(cx1039+330,cy1039-330);
        add(cx1039,cy1039+230);
      }
      add(W/2-760,H/2);add(W/2+760,H/2);
      add(W/2,H/2-620);add(W/2,H/2+620);
      const r8=rect996(8),cy8=r8.y+CANAL_Y;
      for(const gx1039 of[1370,2726]){
        const dx1039=gx1039+(gx1039<DW/2?388:-388);
        add(r8.x+gx1039,cy8+430);add(r8.x+dx1039,cy8+430);
        add(r8.x+dx1039,cy8+765);add(r8.x+gx1039,cy8+765);
      }
      for(let d=1;d<=10;d++){
        const r=rect996(d),cy=r.y+CANAL_Y;
        if(!nearNode(r.x+DW/2,cy))continue;
        for(const bx of[650,3446]){
          const gx=r.x+(bx<DW/2?1370:2726);
          add(r.x+bx,cy-110);add(r.x+bx,cy+110);
          add(gx,cy-110);add(gx,cy+110);
        }
      }
    }
    const n=nodes.length,distA=new Array(n).fill(Infinity),
      prevA=new Array(n).fill(-1),doneA=new Array(n).fill(false);
    distA[0]=0;
    for(let iter=0;iter<n;iter++){
      let u=-1,best=Infinity;
      for(let i=0;i<n;i++)
        if(!doneA[i]&&distA[i]<best){best=distA[i];u=i}
      if(u<0||u===1)break;
      doneA[u]=true;
      for(let v=0;v<n;v++){
        if(v===u||doneA[v])continue;
        const dd=Math.hypot(nodes[v].x-nodes[u].x,
          nodes[v].y-nodes[u].y);
        if(dd>1900)continue;
        if(distA[u]+dd>=distA[v])continue;
        if(!segClear1028(nodes[u],nodes[v]))continue;
        distA[v]=distA[u]+dd;prevA[v]=u;
      }
    }
    if(!isFinite(distA[1])||prevA[1]<0)return;
    const path=[];let cur=1;
    while(cur>0){path.unshift(nodes[cur]);cur=prevA[cur]}
    let chain=null;
    for(let i=path.length-1;i>=0;i--)
      chain={x:path[i].x,y:path[i].y,route1028:true,
        final:chain||undefined};
    if(chain)moveTarget=chain;
  }
  /* swept movement: no low-FPS step jumps a fence, body or canal */
  if(typeof moveHero==='function'){
    const prevMove996=moveHero;
    moveHero=function(dt){
      if(scene!=='outside'){
        if(typeof window!=='undefined')
          window.__outsideMiniScene996=scene;
        return prevMove996(dt);
      }
      fixHero996();route1028();
      /* v1011 substep + sweep every segment, including a hero
         standing exactly on a fence line at FPS 0-1: the old
         startFree check skipped the sweep then and the next
         tangential slide crossed the fence. A segment may leave
         a solid line to open floor, never enter/re-enter solid. */
      const slices1011=Math.max(1,Math.min(12,
        Math.ceil(dt/(1/45))));
      for(let slice=0;slice<slices1011;slice++){
        const ox=hero.x,oy=hero.y;
        prevMove996(dt/slices1011);
        if(scene!=='outside')return;
        if(hero.x===ox&&hero.y===oy)continue;
        const steps=Math.max(1,Math.ceil(
          Math.hypot(hero.x-ox,hero.y-oy)/8));
        let lx=ox,ly=oy,wasSolid=solid996(ox,oy),leftSolid=!wasSolid;
        /* v1128 live west semi-transparent stuck at a fence post
           and east through the fence: starting inside a solid let
           the whole segment cross it. Leaving a solid is allowed
           only for a short run (<=28px, depenetration); a longer
           solid run reverts to the slice start, never crosses. */
        let solidRun1128=0;
        for(let i=1;i<=steps;i++){
          const px=ox+(hero.x-ox)*i/steps;
          const py=oy+(hero.y-oy)*i/steps;
          const solidNow=solid996(px,py);
          if(solidNow)solidRun1128+=
            Math.hypot(hero.x-ox,hero.y-oy)/steps;
          if(solidNow&&leftSolid){
            hero.x=lx;hero.y=ly;
            hero.vx*=.18;hero.vy*=.18;
            break;
          }
          if(solidNow&&wasSolid&&solidRun1128>28&&
             i===steps){
            hero.x=ox;hero.y=oy;
            hero.vx*=.18;hero.vy*=.18;
            break;
          }
          if(!solidNow)leftSolid=true;
          lx=px;ly=py;
        }
      }
    };
  }
  if(typeof freeTarget552==='function'){
    const prevFree996=freeTarget552;
    freeTarget552=function(px,py){
      if(scene!=='outside')return prevFree996(px,py);
      /* v1028 click on the deck itself walks onto the deck;
         click in water beside it snaps to the nearest deck
         centre, never to a legacy rect or the far bank */
      if(onBridge996(px,py)&&!solid996(px,py))
        return{x:px,y:py};
      if(inWater996(px,py)){
        const d1028=districtAt996(px,py),r1028=rect996(d1028);
        let best1028=null,bd1028=1e18;
        for(const bx of BRIDGES1011){
          const bg=bridgeGeom1011(bx);
          const qx=r1028.x+bx;
          const qy=Math.max(r1028.y+CANAL_Y-bg.len/2+24,
            Math.min(r1028.y+CANAL_Y+bg.len/2-24,py));
          const dd=Math.hypot(px-qx,py-qy);
          if(dd<bd1028){bd1028=dd;best1028={x:qx,y:qy}}
        }
        if(best1028&&bd1028<420&&!solid996(best1028.x,best1028.y))
          return best1028;
      }
      const front=(ex,ey)=>{
        for(const dy of[0,42,86,142,206])
          if(!solid996(ex,ey+dy))return{x:ex,y:ey+dy};
        return{x:ex,y:ey}};
      const TX=W/2-800,TY=H-1080,WX=W/2+820,WY=H-1080;
      if(Math.abs(px-(TX-30))<160&&py>TY-118&&py<TY+6)
        return front(TX-34,TY+54);
      if(Math.abs(px-WX)<geom996(14).w*.44&&
         py>WY-118&&py<WY+6)
        return front(WX+(geom996(14).entrance-.5)*geom996(14).w,WY+54);
      if(Math.abs(px-W/2)<176&&py>H-748&&py<H-392)
        return front(W/2,H-353);
      for(const d of nearDistricts996(px,py,760))
        for(const q of quartersNear996(d,py)){
          const a=hall996(d,q);
          if(Math.abs(px-a.x)<a.w*.44&&
             py>a.baseY-118&&py<a.baseY+8)
            return front(a.ring.x,a.ring.y+54);
        }
      const pq=typeof plotAt==='function'?plotAt(px,py):null;
      if(pq&&pq.d<640){
        const st=plotState996(pq.district,pq.plot);
        if(st.type>0){
          const geo=geom996(st.type);
          const cx=pq.x+st.place,base=pq.y+36;
          const stage1006=st.building&&
            typeof S!=='undefined'&&S.houseBuild?
            Math.min(5,(S.houseBuild.stage||0)+1):5;
          const fp=stageFootprint1006(st.type,stage1006);
          const insideStage=Math.abs(px-cx)<fp.halfW&&
            py>base-stageHeight1005(st.type,stage1006)&&
            py<base+fp.bottom;
          if(insideStage&&stage1006<=2&&
             !stageSolid1006(px,py,st.type,stage1006,cx,base))
            return{x:px,y:py}; /* open frame interior */
          if(insideStage)
            return front(cx+(geo.entrance-.5)*geo.w,pq.y+96);
        }
      }
      return prevFree996(px,py);
    };
  }

  /* ---- interaction: only drawn, reachable things ---- */
  function near996(){
    if(typeof entranceAnim!=='undefined'&&entranceAnim)
      return null;
    let best=null,bs=1e18;
    const consider=(o,dd,range,priority)=>{
      if(dd>=range)return;
      if(!o.nearRange976)
        o.nearRange976=Math.max(60,range-24);
      const score=dd-(priority||0);
      if(score<bs){bs=score;best=o}
    };
    for(const d of nearDistricts996(hero.x,hero.y,760))
      for(const q of quartersNear996(d,hero.y)){
        const a=hall996(d,q);
        const hd=dist(hero.x,hero.y,a.ring.x,a.ring.y);
        if(hd<170)return{type:'outsideHallEnter919', /* v1027 button at the ring, never far */
          district:d,quarter:q,x:a.ring.x,y:a.ring.y,
          nearRange976:146,label:'⬆️ ورود به '+a.name};
        const qe=quarterEntrance996(d,q);
        consider({type:'outsideQuarter996',district:d,
          quarter:q,x:qe.x,y:qe.y+56,
          label:'✋ محله '+fa(q)+' — '+
            (quartersApi&&quartersApi.names?
              quartersApi.names[d-1][q-1]:'')},
          dist(hero.x,hero.y,qe.x,qe.y+56),190,10);
      }
    for(const n of npcNear996(760)){
      const dd=dist(hero.x,hero.y,n.x,n.y);
      if(keepersApi&&Array.isArray(keepersApi.keepers)&&
         keepersApi.keepers.includes(n))
        consider({type:'outsideQuarterKeeper996',keeper:n,
          district:n.district,quarter:n.quarter,
          x:n.x,y:n.y,label:'✋ صحبت با '+n.b.npc},dd,190,20);
      else if(detailApi&&n.person)
        consider({type:'outsideCityDetailNpc946',neighbour:n,
          x:n.x,y:n.y,label:'✋ صحبت با '+n.person},dd,190,0);
      else
        consider({type:'npc',b:n.b,x:n.x,y:n.y,
          label:'✋ صحبت با '+n.b.npc},dd,190,
          n.b.id==='outside-carpenter'||
          n.b.id==='outside-architect'?20:0);
    }
    const bn=builder996();
    if(bn)consider({type:'outsideBuilder996',x:bn.home,
      y:bn.homeY,label:'✋ صحبت با داران — سازنده خانه تو'},
      dist(hero.x,hero.y,bn.home,bn.homeY),190,20);
    const TX=W/2-800,TY=H-1080,WX=W/2+820,WY=H-1080;
    const wex=WX+(geom996(14).entrance-.5)*geom996(14).w;
    consider({type:'outsideWorkshop891',x:wex,y:WY+47,
      label:'🪚 کارگاه نجار و معمار بیرون شهر'},
      dist(hero.x,hero.y,wex,WY+47),200,0);
    const m=typeof myPlot==='function'?myPlot():null;
    if(m&&m.type>0&&!(S.houseBuild&&!S.houseBuild.complete&&
       S.houseBuild.type)){
      const q=plotPos996(m.district,m.plot);
      const geo=geom996(m.type);
      const place=S.houseBuild?(S.houseBuild.place||0)*28:0;
      const ex=q.x+place+(geo.entrance-.5)*geo.w;
      if(hero.y>=q.y-20)
        consider({type:'outsideHouse894',x:ex,y:q.y+88,
          label:'⬆️ ورود به خانه‌ات — '+HOUSE_TYPES[m.type-1]},
          dist(hero.x,hero.y,ex,q.y+88),190,20);
    }
    consider({type:'outsideLake1137',x:1000,y:2126,
      label:'🎣 اسکله و ماهیگیری جنگل و دریاچه'},
      dist(hero.x,hero.y,1000,2126),200,15);
    consider({type:'outsideFalls1138',x:5096,y:2126,
      label:'🌊 آبشار و باغ و سکوی تماشا'},
      dist(hero.x,hero.y,5096,2126),200,15);
    consider({type:'outsideMine1151',x:9192,y:2126,
      label:'⛏️ معدن تپه و کورهٔ ذوب'},
      dist(hero.x,hero.y,9192,2126),200,15);
    consider({type:'outsideRuins1152',x:13288,y:2126,
      label:'🏛️ خرابه و غار و طاق شکسته'},
      dist(hero.x,hero.y,13288,2126),200,15);
    consider({type:'outsideFarm1153',x:17384,y:2126,
      label:'🌾 دشت و مزرعه و آسیاب بادی'},
      dist(hero.x,hero.y,17384,2126),200,15);
    consider({type:'outsideShore1154',x:1000,y:6180,
      label:'⚓ ساحل و اسکله و فانوس دریایی'},
      dist(hero.x,hero.y,1000,6180),200,15);
    consider({type:'outsideMill1155',x:5096,y:6180,
      label:'⚙️ رود و آسیاب و چرخ آبی'},
      dist(hero.x,hero.y,5096,6180),200,15);
    consider({type:'outsideWatch1156',x:9192,y:6180,
      label:'🗼 برج دیده‌بانی و آتش نشانه'},
      dist(hero.x,hero.y,9192,6180),200,15);
    consider({type:'outsideGlow1157',x:13288,y:6180,
      label:'🌙 باغ نورانی و دروازهٔ ماه'},
      dist(hero.x,hero.y,13288,6180),200,15);
    consider({type:'outsideAsh1158',x:17384,y:6180,
      label:'👑 تاج خاکستر و اخگرهای زنده'},
      dist(hero.x,hero.y,17384,6180),200,15);
    consider({type:'jobTower844',x:TX-34,y:TY+14,
      label:'🗼 ورود به برج تغییر شغل'},
      dist(hero.x,hero.y,TX-34,TY+14),200,0);
    for(const d of nearDistricts996(hero.x,hero.y,760)){
      const e=entrance996(d);
      consider({type:'outsideEntrance996',district:d,
        x:e.x,y:e.y+56,
        label:'✋ منطقه خانه '+fa(d)+' — '+DISTRICTS[d-1][0]},
        dist(hero.x,hero.y,e.x,e.y+56),190,-40);
    }
    const pq=typeof plotAt==='function'?
      plotAt(hero.x,hero.y):null;
    if(pq){
      /* v1039 live plot 29 interaction opened no panel: the
         point was always centre+250 with lowest priority, so
         NPC/quarter won at the sign. Point is the drawn gate
         (q3 canal fence is +170) and plot wins at its gate */
      const r1039=rect996(pq.district);
      const q3_1039=Math.abs(pq.y-(r1039.y+CENTERS[2]))<1;
      const gateY1039=pq.y+(q3_1039?170:250);
      const inYard1039=Math.abs(hero.x-pq.x)<400&&
        hero.y>pq.y-360&&hero.y<gateY1039+40;
      consider({type:'plot',district:pq.district,
        plot:pq.plot,x:pq.x,y:gateY1039+42,
        /* v1100 live v1099 plot51: in-yard score was capped at
           120 but nearRange976 stayed 216 from the gate point,
           so the frame loop expired the plot label deep in the
           yard and interact opened no panel; yard range is the
           drawn fence yard itself */nearRange976:inYard1039?920:216,
        label:'🏡 '+DISTRICTS[pq.district-1][0]+
          ' — قطعه '+plotFa959(pq.district,pq.plot)+' از ۱۰'},
        inYard1039?Math.min(120,
          dist(hero.x,hero.y,pq.x,gateY1039+42)):
          dist(hero.x,hero.y,pq.x,gateY1039+42),240,35);
    }
    if(Math.abs(hero.x-W/2)<112&&hero.y>H-470&&hero.y<H-280)
      consider({type:'outsideGate',x:W/2,y:H-353,
        label:'🏰 برگشت به شهر خاکستر'},
        dist(hero.x,hero.y,W/2,H-353),190,80);
    return best;
  }
  function compass996(tx,ty){
    const dx=tx-hero.x,dy=ty-hero.y;
    if(Math.abs(dx)<90&&Math.abs(dy)<90)return'همین‌جا';
    const ns=dy<-90?'شمال':dy>90?'جنوب':'';
    const ew=dx<-90?'غرب':dx>90?'شرق':'';
    return(ns&&ew?ns+'‌'+ew:ns||ew)+' — '+
      fa(Math.round(Math.hypot(dx,dy)))+' گام';
  }
  function occupancy996(d,q){
    const plots=q?quarterPlots959(d,q):activePlots959(d);
    const occupied=(typeof outsidePlots!=='undefined'?
      outsidePlots:[]).filter(v=>v.district===d&&
      plots.includes(v.plot));
    return{plots,occupied:occupied.length,
      houses:occupied.filter(v=>v.house_type>0).length,
      empty:plots.filter(p=>
        !occupied.some(v=>v.plot===p))};
  }
  function panelQuarter996(d,q){
    const a=hall996(d,q),occ=occupancy996(d,q);
    const qname=quartersApi&&quartersApi.names?
      quartersApi.names[d-1][q-1]:'محله '+fa(q);
    const m=myPlot();
    let nearest=null,nd=1e18;
    for(const p of occ.empty){
      const pos=plotPos996(d,p);
      const dd=dist(hero.x,hero.y,pos.x,pos.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    openPanel('<h2>🏡 منطقه خانه '+fa(d)+' — '+
      DISTRICTS[d-1][0]+'<br>محله '+fa(q)+' از ۵ — '+
      qname+'</h2><div class="sub">هر منطقه مثل سه آبادی '+
      '۵ محله با تالار، محیط تزئینی مخصوص منطقه، همسایه و ۲ زمین فعال '+
      'دارد؛ خدمت تالار این محله: <b>'+a.service+'</b>.</div>'+
      IT+'زمین‌های فعال این محله: <b>'+
      occ.plots.map(p=>plotFa959(d,p)).join(' و ')+'</b> — گرفته‌شده: '+
      '<b>'+fa(occ.occupied)+' از '+fa(occ.plots.length)+
      '</b> — خانه ساخته‌شده: <b>'+fa(occ.houses)+
      '</b> — خالی: <b>'+fa(occ.empty.length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        plotFa959(d,nearest)+'</b> ('+
        compass996(plotPos996(d,nearest).x,
          plotPos996(d,nearest).y)+')':'')+
      (m?'<br>قطعه تو: <b>'+DISTRICTS[m.district-1][0]+
        ' — قطعه '+plotFa959(m.district,m.plot)+'</b>':'<br>هنوز قطعه‌ای نداری.')+
      '</div>'+IT+'تالار محله: '+compass996(a.ring.x,a.ring.y)+
      '<br>میدان مرکزی و بازارچه: '+compass996(W/2,H/2)+
      '<br>کارگاه دارا نجار و مهرا معمار: '+
      compass996(W/2+820,H-1080)+
      '<br>دروازه برگشت به شهر خاکستر: '+
      compass996(W/2,H-420)+
      '<br>روند خانه: قطعه بخر، پیش دارا و مهرا ساختمان را '+
      'انتخاب کن، مواد هر پنج مرحله را جدا به قطعه ببر و بساز.'+
      '</div>'+(!m&&nearest?
        '<div class="row"><button class="btn gold" '+
        'onclick="claimPlot('+d+','+nearest+')">🏠 خرید فوری '+
        'نزدیک‌ترین قطعه خالی محله — قطعه '+plotFa959(d,nearest)+
        ' — 🪙 '+fa(houseCost(1))+'</button></div>':'')+
      closeBtn); /* v1031 quarter panel itself offers purchase, no extra screen button */
  }
  function panelDistrict996(d){
    const occ=occupancy996(d,0),m=myPlot();
    const id=identityApi&&identityApi.identity?
      identityApi.identity[d-1]:null;
    let nearest=null,nd=1e18;
    for(const p of occ.empty){
      const pos=plotPos996(d,p);
      const dd=dist(hero.x,hero.y,pos.x,pos.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    openPanel('<h2>🏡 منطقه خانه '+fa(d)+' — '+
      DISTRICTS[d-1][0]+'</h2><div class="sub">'+
      (id?id[0]+' '+id[1]+' — '+id[2]+' — نشانه: '+id[3]:
        'یکی از ۱۰ منطقه خانه بیرون شهر')+
      '؛ ۵ محله، ۵ تالار، ساختمان آماده کم و دقیقاً ۱۰ زمین '+
      'فعال، وصل به منطقه‌های همسایه با خیابان و گذر باز.</div>'+
      IT+'قطعه گرفته‌شده: <b>'+fa(occ.occupied)+' از '+
      fa(occ.plots.length)+'</b> — خانه ساخته‌شده: <b>'+
      fa(occ.houses)+'</b> — خالی: <b>'+fa(occ.empty.length)+
      '</b>'+(nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        plotFa959(d,nearest)+'</b> ('+
        compass996(plotPos996(d,nearest).x,
          plotPos996(d,nearest).y)+')':'')+
      (m?'<br>قطعه تو: <b>'+DISTRICTS[m.district-1][0]+
        ' — قطعه '+plotFa959(m.district,m.plot)+'</b>':'<br>هنوز قطعه‌ای نداری.')+
      '</div>'+IT+'میدان مرکزی و بازارچه: '+compass996(W/2,H/2)+
      '<br>کارگاه دارا نجار و مهرا معمار: '+
      compass996(W/2+820,H-1080)+
      '<br>دروازه برگشت به شهر خاکستر: '+
      compass996(W/2,H-420)+'</div>'+(!m&&nearest?
        '<div class="row"><button class="btn gold" '+
        'onclick="claimPlot('+d+','+nearest+')">🏠 خرید فوری '+
        'نزدیک‌ترین قطعه خالی — قطعه '+plotFa959(d,nearest)+
        ' — 🪙 '+fa(houseCost(1))+'</button></div>':'')+
      closeBtn);
  }

  /* v1232 item3 audit: identity landmark was missing from the
     minimap in all 10 regions and quarter-3 keepers of regions
     3-10 had no identity service/quest text. One table drives
     minimap tag + keeper service for every region. */
  const IDENTITY1232=[
    [1000,2126,'دریاچه','#9fe8ff','خدمت دریاچه: اسکله و ماهیگیری ','؛ زیارتگاه جنگل ','؛ مأموریتم: سه نیلوفر تازه از کنار نیزار برای زیارتگاه بیاور.',1640,2124],
    [5096,2126,'آبشار','#9fe8ff','خدمت آبشار: سکوی تماشا ','؛ آلاچیق باغ ','؛ مأموریتم: پنج گلبرگ تازه از تراس‌های گل برای آلاچیق بیاور.',5736,2124],
    [9192,2126,'معدن','#ffd75e','خدمت معدن: دهانهٔ معدن و کورهٔ ذوب ','؛ واگن سنگ ','؛ مأموریتم: سه سنگ معدن تازه از واگن برای کوره بیاور.',9460,2166],
    [13288,2126,'خرابه و غار','#cbb8ff','خدمت خرابه: طاق شکسته و دهانهٔ غار ','؛ ستون افتاده ','؛ مأموریتم: سه بلور درخشان از دهانهٔ غار بیاور.',13556,2096],
    [17384,2126,'مزرعه','#ffe9a8','خدمت مزرعه: آسیاب بادی و گندمزار ','؛ مترسک ','؛ مأموریتم: پنج خوشهٔ گندم رسیده برای آسیاب بیاور.',17636,2096],
    [1000,6180,'ساحل و فانوس','#9fe8ff','خدمت ساحل: اسکله و فانوس دریایی ','؛ قایق ','؛ مأموریتم: سه صدف درخشان از شن‌های ساحل برای فانوس بیاور.',1252,6374],
    [5096,6180,'آسیاب آبی','#bfefff','خدمت آسیاب: چرخ آبی و کیسه‌های آرد ','؛ گاری غله ','؛ مأموریتم: دو کیسه غله از گاری به در آسیاب برسان.',5412,6146],
    [9192,6180,'دیده‌بانی','#ffb37a','خدمت دیده‌بانی: برج و آتش نشانه ','؛ هدف تیراندازی ','؛ مأموریتم: سه دسته هیزم خشک برای آتش نشانه بیاور.',9560,6100],
    [13288,6180,'باغ نورانی','#c9ffe8','خدمت باغ نورانی: دروازهٔ ماه و گل‌های بلوری ','؛ درخت نور ','؛ مأموریتم: چهار گل بلوری برای فانوس‌های سنگی بیاور.',13380,6036],
    [17384,6180,'تاج خاکستر','#ffb3b3','خدمت تاج خاکستر: بنای ابسیدین و آتشدان‌ها ','؛ دهانهٔ اخگر ','؛ مأموریتم: سه اخگر زنده برای آتشدان‌ها بیاور.',17740,6204]];
  function panelKeeper996(k){
    const d=k.district,q=k.quarter,occ=occupancy996(d,q);
    let nearest=null,nd=1e18;
    for(const p of occ.empty){
      const pos=plotPos996(d,p);
      const dd=dist(hero.x,hero.y,pos.x,pos.y);
      if(dd<nd){nd=dd;nearest=p}
    }
    const a=hall996(d,q),m=myPlot();
    openPanel('<h2>🧑 '+k.b.npc+'</h2><div class="sub">'+
      '«من نگهبان تالار محله '+fa(q)+' در منطقه خانه '+fa(d)+
      '، '+DISTRICTS[d-1][0]+' هستم. خدمت تالار ما: <b>'+
      a.service+'</b>.»</div>'+IT+
      'زمین‌های فعال این محله: <b>'+
      occ.plots.map(p=>plotFa959(d,p)).join(' و ')+'</b> — گرفته‌شده: '+
      '<b>'+fa(occ.occupied)+' از '+fa(occ.plots.length)+
      '</b> — خانه ساخته‌شده: <b>'+fa(occ.houses)+
      '</b> — خالی: <b>'+fa(occ.empty.length)+'</b>'+
      (nearest?'<br>نزدیک‌ترین قطعه خالی: <b>قطعه '+
        plotFa959(d,nearest)+' از ۱۰</b> ('+
        compass996(plotPos996(d,nearest).x,
          plotPos996(d,nearest).y)+')':'')+
      (m?'<br>قطعه تو: <b>'+DISTRICTS[m.district-1][0]+
        ' — قطعه '+plotFa959(m.district,m.plot)+'</b>':'<br>هنوز قطعه‌ای نداری.')+
      '</div>'+IT+'ورودی تالار: '+compass996(a.ring.x,a.ring.y)+
      '<br>میدان مرکزی: '+compass996(W/2,H/2)+
      '<br>کارگاه دارا و مهرا: '+compass996(W/2+820,H-1080)+
      '<br>دروازه برگشت: '+compass996(W/2,H-420)+
      (q===3?'<br>'+IDENTITY1232[d-1][4]+
        compass996(IDENTITY1232[d-1][0],IDENTITY1232[d-1][1])+
        IDENTITY1232[d-1][5]+
        compass996(IDENTITY1232[d-1][7],IDENTITY1232[d-1][8])+
        IDENTITY1232[d-1][6]:'')+'</div>'+
      (window.__skyHint1233?window.__skyHint1233():'')+closeBtn); /* v1233 subtle sky hint at quarter keeper */
  }
  function panelLake1137(){
    openPanel('<h2>🎣 اسکلهٔ جنگل و دریاچه</h2><div class="sub">'+
      'اسکلهٔ چوبی روی آب دریاچه، قایق بسته کنار نیزار و '+
      'جای ماهیگیری سپیده‌دم. از تابلو، مسیر سنگی مخفی به '+
      'زیارتگاه جنگل و باغچهٔ گیاه می‌رسد و شب‌ها کرم‌های '+
      'شب‌تاب بالای بیشه می‌چرخند.</div>'+IT+
      'مأموریت نگهبان محله: سه نیلوفر تازه از کنار نیزار '+
      'برای کاسه‌های زیارتگاه بیاور؛ نیلوفرها را از ریشه نکن.'+
      '<br>زیارتگاه جنگل: '+compass996(1640,2124)+
      '<br>باغچهٔ گیاه: '+compass996(1246,2066)+
      '<br>قایق و نیزار: '+compass996(1162,2348)+'</div>'+
      closeBtn);
  }
  function panelFalls1138(){
    openPanel('<h2>🌊 آبشار و باغ</h2><div class="sub">'+
      'آب از صخره‌های دو سوی کانال پایین می‌ریزد، مه روی '+
      'حوضچه می‌چرخد و رنگین‌کمان کم‌رنگی در پاشش آب '+
      'پیداست. از سکوی چوبی، مسیر سنگی مخفی به آلاچیق '+
      'باغ و تراس‌های گل می‌رسد و پروانه‌ها بالای باغ '+
      'می‌چرخند.</div>'+IT+
      'مأموریت نگهبان محله: پنج گلبرگ تازه از تراس‌های گل '+
      'برای آلاچیق بیاور؛ گل‌ها را از ریشه نکن.'+
      '<br>آلاچیق باغ: '+compass996(5736,2124)+
      '<br>تراس گل: '+compass996(5342,2066)+
      '<br>حوضچه و مه: '+compass996(5096,2338)+'</div>'+
      closeBtn);
  }
  function panelMine1151(){
    openPanel('<h2>⛏️ تپه و معدن</h2><div class="sub">'+
      'دهانهٔ معدن در دل تپه، واگن سنگ روی ریل و کورهٔ ذوب '+
      'با دود زنده کنار خیابان است. رگه‌های طلا و بلور سبز '+
      'در پای تپه می‌درخشند.</div>'+IT+
      'مأموریت نگهبان محله: سه سنگ معدن تازه از واگن برای '+
      'کورهٔ ذوب بیاور؛ کلاه ایمنی را فراموش نکن.'+
      '<br>دهانهٔ معدن: '+compass996(9832,2124)+
      '<br>کورهٔ ذوب: '+compass996(10036,2096)+
      '<br>واگن سنگ: '+compass996(9460,2166)+'</div>'+
      closeBtn);
  }
  function panelRuins1152(){
    openPanel('<h2>🏛️ خرابه و غار</h2><div class="sub">'+
      'طاق شکسته و ستون‌های افتاده روی مسیر سنگی، دهانهٔ غار '+
      'با قندیل و بلورهای درخشان و مشعل‌های زنده، و خفاش‌ها '+
      'بالای غار می‌چرخند.</div>'+IT+
      'مأموریت نگهبان محله: سه بلور درخشان از دهانهٔ غار '+
      'بیاور؛ مشعل را روشن نگه دار و خفاش‌ها را بیدار نکن.'+
      '<br>دهانهٔ غار: '+compass996(13988,2124)+
      '<br>طاق شکسته: '+compass996(13684,2088)+
      '<br>ستون افتاده: '+compass996(13556,2096)+'</div>'+
      closeBtn);
  }
  function panelFarm1153(){
    openPanel('<h2>🌾 دشت و مزرعه</h2><div class="sub">'+
      'آسیاب بادی با پره‌های چرخان، گندمزار موج‌دار و مترسک، '+
      'بسته‌های کاه و آبشخور آبیاری کنار دشت است.</div>'+IT+
      'مأموریت نگهبان محله: پنج خوشهٔ گندم رسیده از گندمزار '+
      'برای آسیاب بیاور؛ مترسک را سر جایش نگه دار.'+
      '<br>آسیاب بادی: '+compass996(18132,2104)+
      '<br>مترسک: '+compass996(17636,2096)+
      '<br>آبشخور: '+compass996(18336,2072)+'</div>'+
      closeBtn);
  }
  function panelShore1154(){
    openPanel('<h2>⚓ ساحل و اسکله</h2><div class="sub">'+
      'اسکلهٔ چوبی روی آب، قایق موج‌خور، فانوس دریایی با نور '+
      'چرخان، تور ماهیگیری و مرغ‌های دریایی کنار ساحل است.</div>'+IT+
      'مأموریت نگهبان محله: سه صدف درخشان از شن‌های ساحل '+
      'برای فانوس بیاور؛ روی اسکله تا انتها برو.'+
      '<br>فانوس دریایی: '+compass996(1736,6158)+
      '<br>قایق: '+compass996(1252,6374)+
      '<br>تور ماهیگیری: '+compass996(1620,6298)+'</div>'+
      closeBtn);
  }
  function panelMill1155(){
    openPanel('<h2>⚙️ رود و آسیاب</h2><div class="sub">'+
      'آسیاب آبی با چرخ چرخان کنار رود، کیسه‌های آرد، گاری '+
      'غله و اردک‌های رودخانه کنار آسیاب است.</div>'+IT+
      'مأموریت نگهبان محله: دو کیسه غله از گاری به در آسیاب '+
      'برسان؛ چرخ را از نزدیک ببین.'+
      '<br>آسیاب آبی: '+compass996(5736,6158)+
      '<br>گاری غله: '+compass996(5412,6146)+
      '<br>اردک‌ها: '+compass996(5516,6386)+'</div>'+
      closeBtn);
  }
  function panelWatch1156(){
    openPanel('<h2>🗼 برج دیده‌بانی</h2><div class="sub">'+
      'برج سنگی با پرچم موج‌دار و آتش نشانهٔ زنده، هدف‌های '+
      'تیراندازی، قفسهٔ شمشیر و صندوق‌های تدارکات کنار برج است.</div>'+IT+
      'مأموریت نگهبان محله: سه دسته هیزم خشک برای آتش نشانه '+
      'بیاور؛ یک تیر به مرکز هدف بزن.'+
      '<br>برج دیده‌بانی: '+compass996(9832,6158)+
      '<br>هدف تیراندازی: '+compass996(9560,6100)+
      '<br>قفسهٔ شمشیر: '+compass996(10060,6120)+'</div>'+
      closeBtn);
  }
  function panelGlow1157(){
    openPanel('<h2>🌙 باغ نورانی</h2><div class="sub">'+
      'دروازهٔ ماه سنگی، گل‌های بلوری درخشان، درخت‌های نور، '+
      'قارچ‌های نورانی، فانوس‌های سنگی و کرم‌های شب‌تاب '+
      'باغ را روشن کرده‌اند.</div>'+IT+
      'مأموریت نگهبان محله: چهار گل بلوری درخشان برای فانوس‌های '+
      'سنگی بیاور؛ از میان دروازهٔ ماه بگذر.'+
      '<br>دروازهٔ ماه: '+compass996(13928,6158)+
      '<br>درخت نور: '+compass996(13380,6036)+
      '<br>فانوس سنگی: '+compass996(13780,6180)+'</div>'+
      closeBtn);
  }
  function panelAsh1158(){
    openPanel('<h2>👑 تاج خاکستر</h2><div class="sub">'+
      'بنای تاج ابسیدین با قلب اخگری، درخت‌های خاکستری، '+
      'دهانه‌های اخگر، آتشدان‌ها و حلقهٔ سنگی ترک‌خورده '+
      'کنار تاج است.</div>'+IT+
      'مأموریت نگهبان محله: سه اخگر زنده از دهانه‌ها برای '+
      'آتشدان‌ها بیاور؛ دور حلقهٔ ترک‌خورده بچرخ.'+
      '<br>تاج خاکستر: '+compass996(18024,6158)+
      '<br>دهانهٔ اخگر: '+compass996(17740,6204)+
      '<br>درخت خاکستری: '+compass996(17560,6052)+'</div>'+
      closeBtn);
  }
  if(typeof findNear==='function'){
    const prevNear996=findNear;
    findNear=function(){
      if(scene!=='outside')return prevNear996();
      fixHero996();
      return near996();
    };
  }
  if(typeof interact==='function'){
    const prevInteract996=interact;
    interact=function(){
      if(scene!=='outside')return prevInteract996();
      near=near996();
      if(!near)return;
      if(near.type==='outsideQuarter996'){
        hero.actionT=.45;
        panelQuarter996(near.district,near.quarter);return;
      }
      if(near.type==='outsideEntrance996'){
        hero.actionT=.45;
        panelDistrict996(near.district);return;
      }
      if(near.type==='outsideLake1137'){
        hero.actionT=.45;panelLake1137();return;
      }
      if(near.type==='outsideFalls1138'){
        hero.actionT=.45;panelFalls1138();return;
      }
      if(near.type==='outsideMine1151'){
        hero.actionT=.45;panelMine1151();return;
      }
      if(near.type==='outsideRuins1152'){
        hero.actionT=.45;panelRuins1152();return;
      }
      if(near.type==='outsideFarm1153'){
        hero.actionT=.45;panelFarm1153();return;
      }
      if(near.type==='outsideShore1154'){
        hero.actionT=.45;panelShore1154();return;
      }
      if(near.type==='outsideMill1155'){
        hero.actionT=.45;panelMill1155();return;
      }
      if(near.type==='outsideWatch1156'){
        hero.actionT=.45;panelWatch1156();return;
      }
      if(near.type==='outsideGlow1157'){
        hero.actionT=.45;panelGlow1157();return;
      }
      if(near.type==='outsideAsh1158'){
        hero.actionT=.45;panelAsh1158();return;
      }
      if(near.type==='outsideQuarterKeeper996'){
        hero.actionT=.45;panelKeeper996(near.keeper);return;
      }
      if(near.type==='plot'){
        /* v1039 live plots 29/49/22: interact opened no buy
           panel through the legacy wrapper chain; active
           outside layer opens the plot panel directly */
        hero.actionT=.45;
        if(typeof showPlot==='function')
          showPlot(near.district,near.plot);
        return;
      }
      if(near.type==='outsideBuilder996'){
        hero.actionT=.45;
        const m=myPlot();
        if(m&&typeof showHouseBuild253==='function')
          showHouseBuild253(m.district,m.plot);
        return;
      }
      return prevInteract996();
    };
  }

  let pillKey1008='';
  function syncPlacePill1008(d,qa){
    if(typeof scene!=='undefined'&&scene!=='outside'){pillKey1008='';return} /* v1496 item7: outside pill never stales settlements/zones/sky; key reset so return re-syncs */
    const key=d+'|'+qa.quarter;
    if(key===pillKey1008)return;
    pillKey1008=key;
    const pill=typeof document!=='undefined'&&
      document.getElementById?
      document.getElementById('placePill'):null;
    if(pill)pill.textContent='📍 🏡 بیرون شهر — منطقه خانه '+
      fa(d)+' — '+DISTRICTS[d-1][0]+' — محله '+fa(qa.quarter);
  }
  /* ---- minimap: local window, real places ---- */
  if(typeof drawMini==='function'){
    const prevMini996=drawMini;
    let miniStatic996=null,miniKey996='';
    drawMini=function(){
      if(scene!=='outside')return prevMini996();
      const el=document.getElementById('miniCv');
      if(!el)return;
      if(el.width!==600){el.width=600;el.height=464}
      const wrap=document.getElementById('mini');
      if(wrap){wrap.classList.add('hud');
        wrap.style.display=innerHeight<=500?'none':'block'}
      const d=districtAt996(hero.x,hero.y);
      const qa=quarterAt996(hero.x,hero.y);
      const vw=2600,vh=1760;
      /* v997 static layer and hero dot share one quantized window:
         the old floor(300) key let roads/markers lag the dot by up
         to 300 world px, so labels/minimap disagreed with scene */
      const wx0=Math.max(0,Math.min(W-vw,
        Math.round((hero.x-vw/2)/400)*400));
      const wy0=Math.max(0,Math.min(H-vh,
        Math.round((hero.y-vh/2)/400)*400));
      syncPlacePill1008(d,qa);
      const X=v=>14+(v-wx0)/vw*272,Y=v=>38+(v-wy0)/vh*184;
      const key=d+'|'+qa.quarter+'|'+wx0+'|'+wy0+'|'+
        (S.plot?S.plot.district+'_'+S.plot.plot:'')+'|'+
        occSig999(); /* v1039 minimap never stale vs fence/labels */
      if(key!==miniKey996||!miniStatic996){
        miniKey996=key;
        miniStatic996=miniStatic996||
          document.createElement('canvas');
        miniStatic996.width=600;miniStatic996.height=464;
        const m=miniStatic996.getContext('2d');
        m.setTransform(2,0,0,2,0,0);
        m.fillStyle='#16241c';m.fillRect(0,0,300,232);
        const grad=m.createLinearGradient(0,38,0,222);
        grad.addColorStop(0,'#3f7a3a');
        grad.addColorStop(1,'#2c5c30');
        m.fillStyle=grad;m.fillRect(14,38,272,184);
        m.save();m.beginPath();m.rect(14,38,272,184);m.clip();
        const districts=nearDistricts996(
          wx0+vw/2,wy0+vh/2,Math.max(vw,vh));
        m.strokeStyle='rgba(232,214,170,.75)';
        m.lineCap='round';
        for(const dd of districts){
          const r=rect996(dd),ax=r.x+DW/2;
          m.lineWidth=8;m.beginPath();
          m.moveTo(X(ax),Math.max(38,Y(r.y)));
          m.lineTo(X(ax),Math.min(222,Y(r.y+r.h)));m.stroke();
          for(const cy of CENTERS){
            const sy=r.y+cy+330;
            if(sy<wy0-80||sy>wy0+vh+80)continue;
            m.lineWidth=6;m.beginPath();
            m.moveTo(Math.max(14,X(r.x)),Y(sy));
            m.lineTo(Math.min(286,X(r.x+r.w)),Y(sy));m.stroke();
          }
          if(WATER_DISTRICTS.has(dd)){
            const cy=r.y+CANAL_Y;
            if(cy>wy0-80&&cy<wy0+vh+80){
              m.strokeStyle='rgba(64,160,230,.9)';
              m.lineWidth=10;m.beginPath();
              m.moveTo(Math.max(14,X(r.x)),Y(cy));
              m.lineTo(Math.min(286,X(r.x+r.w)),Y(cy));
              m.stroke();
              m.strokeStyle='rgba(232,214,170,.9)';
              m.lineWidth=5;
              for(const bx of BRIDGES1011){
                /* v1020 minimap draws the real joined route:
                   garden street-to-street, avenue along the
                   avenue, plot bridge through the q4 side lane
                   to the front gate and street -- never a
                   straight span ending inside a yard */
                const route1020=bridgeRoute1020(dd,bx);
                m.beginPath();
                route1020.forEach((pt,i1020)=>{
                  if(i1020===0)m.moveTo(X(pt.x),Y(pt.y));
                  else m.lineTo(X(pt.x),Y(pt.y));
                });
                m.stroke();
              }
              m.strokeStyle='rgba(232,214,170,.75)';
            }
          }
        }
        for(const dd of districts){
          const r=rect996(dd),pl=plaza996(dd);
          m.fillStyle='rgba(232,214,170,.55)';
          m.beginPath();
          m.moveTo(X(pl.x-520),Y(pl.y));
          m.lineTo(X(pl.x-200),Y(pl.y-300));
          m.lineTo(X(pl.x+240),Y(pl.y-270));
          m.lineTo(X(pl.x+520),Y(pl.y-40));
          m.lineTo(X(pl.x+260),Y(pl.y+300));
          m.lineTo(X(pl.x-240),Y(pl.y+270));
          m.closePath();m.fill();
          m.fillStyle='rgba(90,160,80,.65)';
          for(const cy of CENTERS)for(const gx of[1370,2726]){
            m.fillRect(X(r.x+gx-340),Y(r.y+cy-205),
              680/vw*272,410/vh*184);
          }
        }
        m.save();m.setLineDash([7,5]);
        m.strokeStyle='rgba(255,215,94,.85)';m.lineWidth=2.5;
        for(let col=1;col<5;col++){
          const bx=col*DW;
          if(bx>wx0&&bx<wx0+vw){
            m.beginPath();m.moveTo(X(bx),38);
            m.lineTo(X(bx),222);m.stroke();
          }
        }
        if(DH>wy0&&DH<wy0+vh){
          m.beginPath();m.moveTo(14,Y(DH));
          m.lineTo(286,Y(DH));m.stroke();
        }
        m.restore();
        /* v1178 minimap plots: number 1..10 + status colour
           (empty pale, occupied orange, mine green) matching
           sign/panel numbering exactly */
        m.lineWidth=1.5;
        for(const dd of districts)
          for(const p of activePlots959(dd)){
            const q=plotPos996(dd,p);
            if(q.x<wx0-200||q.x>wx0+vw+200||
               q.y<wy0-200||q.y>wy0+vh+200)continue;
            const mine1178=S.plot&&S.plot.district===dd&&
              S.plot.plot===p;
            const occ1178=mine1178||(typeof outsidePlots!==
              'undefined'&&outsidePlots.some(v=>
              v.district===dd&&v.plot===p));
            m.fillStyle=mine1178?'rgba(122,255,168,.55)':
              occ1178?'rgba(255,150,60,.50)':
              'rgba(255,242,196,.20)';
            m.strokeStyle=mine1178?'#7affa8':
              occ1178?'rgba(255,179,122,.8)':
              'rgba(255,233,168,.45)';
            m.fillRect(X(q.x-430),Y(q.y-360),
              860/vw*272,610/vh*184);
            m.strokeRect(X(q.x-430),Y(q.y-360),
              860/vw*272,610/vh*184);
            m.save();m.font='900 20px Vazirmatn,Tahoma';
            m.textAlign='center';m.direction='ltr';
            m.lineWidth=5;m.strokeStyle='rgba(10,8,20,.85)';
            const no1178=plotFa959(dd,p);
            m.strokeText(no1178,X(q.x),Y(q.y)+7);
            m.fillStyle=mine1178?'#d8ffe4':'#fff2c4';
            m.fillText(no1178,X(q.x),Y(q.y)+7);m.restore();
          }
        const dot=(px,py,c,rad)=>{
          m.fillStyle=c;m.beginPath();
          m.arc(X(px),Y(py),rad||6,0,7);m.fill();
          m.strokeStyle='rgba(10,8,20,.8)';m.lineWidth=2;
          m.stroke()};
        const tagSeen999=new Set(),tagBoxes999=[];
        const tag=(px,py,text,color)=>{
          /* v1115 minimap text root: the canvas is 300 logical px
             shown at 198/176 CSS px, so 17px tags rendered ~10px
             over green/roads and read tiny/overlapping live.
             Tags are now 23px on a dark backing plate, the
             collision box matches the plate, and important
             places tag before the hall (deferred below). */
          if(tagSeen999.has(text))return;
          tagSeen999.add(text);
          m.save();m.font='900 23px Vazirmatn,Tahoma';
          m.textAlign='center';m.direction='ltr';m.lineWidth=6;
          const tw=m.measureText(text).width;
          px=Math.max(20+tw/2,Math.min(280-tw/2,px));
          py=Math.max(64,Math.min(212,py));
          if(tagBoxes999.some(b=>Math.abs(b[0]-px)<(b[2]+tw)/2+12&&
             Math.abs(b[1]-py)<30)){m.restore();return}
          tagBoxes999.push([px,py,tw]);
          m.fillStyle='rgba(10,8,20,.74)';
          m.fillRect(px-tw/2-7,py-20,tw+14,27);
          m.strokeStyle='rgba(255,233,168,.35)';m.lineWidth=1.5;
          m.strokeRect(px-tw/2-7,py-20,tw+14,27);
          m.strokeStyle='rgba(10,8,20,.92)';m.lineWidth=6;
          m.strokeText('\u200f'+text+'\u200f',px,py);
          m.fillStyle=color||'#ffe9a8';
          m.fillText('\u200f'+text+'\u200f',px,py);m.restore()};
        let hallTag1115=null;
        for(const dd of districts)
          for(let q=1;q<=5;q++){
            const a=hall996(dd,q);
            if(Math.abs(a.x-hero.x)>vw/2+300||
               Math.abs(a.baseY-hero.y)>vh/2+300)continue;
            dot(a.x,a.baseY,'#ffd75e',7);
            if(!hallTag1115&&Math.abs(a.x-hero.x)<900&&
               Math.abs(a.baseY-hero.y)<900)
              hallTag1115=[X(a.x),Y(a.baseY)-18];
          }
        const place=(px,py,text,color)=>{
          if(px>=wx0&&px<=wx0+vw&&py>=wy0&&py<=wy0+vh){
            dot(px,py,color,7);tag(X(px),Y(py)-18,text,color);
          }else{
            const ax=Math.max(28,Math.min(272,X(px)));
            const ay=Math.max(56,Math.min(208,Y(py)));
            dot(wx0+(ax-14)/272*vw,wy0+(ay-38)/184*vh,color,6);
            tag(ax,ay-16,text,color);
          }};
        for(const dd1232 of districts){const id1232=IDENTITY1232[dd1232-1];
          if(id1232[0]>=wx0-200&&id1232[0]<=wx0+vw+200&&
             id1232[1]>=wy0-200&&id1232[1]<=wy0+vh+200)
            place(id1232[0],id1232[1],id1232[2],id1232[3])}
        place(W/2-800,H-1080,'برج','#cbb8ff');
        place(W/2+820,H-1080,'کارگاه','#ffb37a');
        place(W/2,H-420,'دروازه شهر','#9fe8ff');
        place(W/2,H/2,'میدان مرکزی','#9fe8ff');
        for(const dd1179 of districts){ /* v1179 bridge glyphs in every district inside window, not only hero district at seams */
          const r=rect996(dd1179);
          for(const bx of BRIDGES1011){
            const gx1027=X(r.x+bx),gy1027=Y(r.y+CANAL_Y);
            if(gy1027<38||gy1027>222)continue;
            if(gx1027<16||gx1027>284)continue;
            const gw1027=bx===DW/2?7:(bx===1370||bx===2726)?5:4;
            m.strokeStyle='#ffe9a8';m.lineWidth=2.4;
            m.beginPath();
            m.moveTo(gx1027-gw1027,gy1027-9);
            m.lineTo(gx1027-gw1027,gy1027+9);
            m.moveTo(gx1027+gw1027,gy1027-9);
            m.lineTo(gx1027+gw1027,gy1027+9);m.stroke();
            m.strokeStyle='#bfefff';m.lineWidth=2;
            m.beginPath();m.moveTo(gx1027,gy1027-9);
            m.lineTo(gx1027,gy1027+9);m.stroke();
          }
        }
        if(WATER_DISTRICTS.has(d)){
          const r=rect996(d);
          const nearBx=BRIDGES1011.reduce((a,b)=>
            Math.abs(hero.x-(r.x+b))<Math.abs(hero.x-(r.x+a))?b:a);
          place(r.x+nearBx,r.y+CANAL_Y,
            nearBx===DW/2?'پل اصلی':
            (nearBx===1370||nearBx===2726)?'پل باغ':'پل زمین',
            '#bfefff');
        }
        if(S.plot){
          const pp=plotPos996(S.plot.district,S.plot.plot);
          place(pp.x,pp.y,'خانه تو','#7affa8');
        }
        /* v1115 hall tags last: tower/workshop/gate/bridge/home
           win the space, the hall label only fills a free spot */
        if(hallTag1115)
          tag(hallTag1115[0],hallTag1115[1],'تالار','#ffd75e');
        m.restore();
        m.strokeStyle='rgba(255,233,168,.55)';m.lineWidth=3;
        m.strokeRect(14,38,272,184);
        m.save();m.direction='ltr';m.textAlign='center';
        let tfs=24; /* v1115 */
        const title='بیرون شهر — منطقه '+fa(d)+
          ' — محله '+fa(qa.quarter);
        m.font='900 '+tfs+'px Vazirmatn,Tahoma';
        while(tfs>18&&m.measureText(title).width>286){
          tfs--;m.font='900 '+tfs+'px Vazirmatn,Tahoma'}
        m.lineWidth=5;m.strokeStyle='rgba(10,8,20,.92)';
        m.strokeText(title,150,27);
        m.fillStyle='#ffe9a8';m.fillText(title,150,27);
        m.restore();
      }
      const m=el.getContext('2d');
      m.setTransform(1,0,0,1,0,0);
      m.drawImage(miniStatic996,0,0);
      m.setTransform(2,0,0,2,0,0);
      const hx=Math.max(23,Math.min(277,X(hero.x)));
      const hy=Math.max(47,Math.min(213,Y(hero.y)));
      const face=hero.face==='e'?[1,0]:hero.face==='w'?[-1,0]:
        hero.face==='n'?[0,-1]:[0,1];
      m.strokeStyle='#fff';m.lineWidth=4;m.lineCap='round';
      m.beginPath();m.moveTo(hx,hy);
      m.lineTo(hx+face[0]*16,hy+face[1]*16);m.stroke();
      m.fillStyle='#ff5a5a';m.beginPath();
      m.arc(hx,hy,9,0,7);m.fill();
      m.strokeStyle='#fff';m.lineWidth=3;m.stroke();
    };
  }

  if(typeof window!=='undefined')
    window.__outsideCity996={
      oldOutsideDeleted996:true,
      redesignedLikeCitySettlements996:true,
      districtSize996:[DW,DH],worldSize996:[W,H],
      districts996:10,quartersPerDistrict996:5,
      plotsPerDistrict996:10,totalActivePlots996:100,
      decorativeHousesPerDistrict996:0,
      halls996:50,districtsConnected996:true,
      districtsDistinct996:true,gapsOpen996:true,
      invisibleWallsDeleted996:true,
      polishedSpriteHousesTower996:true,
      stageDesignAtStageStart996:true,
      clashFiveStage996:true,bridge996:true,
      hallEntry996:true,minimapMarkers996:true,
      northGateRoute996:true,legacyLayersDeleted996:true,
      bridgeWoodSprite997:true,bridgeCentreOpen997:true,
      canalWave997:true,propsOffBridge997:true,
      npcOffCanal997:true,stallKeeperBehindStall997:true,
      ghostStallShadowDeleted997:true,groundSeam997:true,
      layoutCache997:true,npcSpatial997:true,
      minimapWindowAligned997:true,chunkIdlePrefetch997:true,
      tightBodySprites998:true,groundJoin998:true,
      foundationThreshold998:true,frontEnvOverlap998:true,
      directionalContactShadow998:true,
      pastedPictureDeleted998:true,
      featheredCityMask999:true,partialDecorDeleted999:true,
      doorAlignedRoad999:true,straightBridge999:true,
      deckOnlyWater999:true,uprightFence999:true,
      labelOnce999:true,minimapTagOnce999:true,
      exactChunkBlit999:true,fpsCache999:true,
      newBuildingsApproved1000:true,newHouseTypes1000:20,
      newHouseStages1000:5,newStagePieces1000:100,
      cityBuildingsOutside1000:false,
      fewReadyBuildings1000:true,playerBuildsRest1000:true,
      districtDecorDetail1000:true,
      everyPlotPositionNatural1000:true,
      liveFaultsFixed1001:true,cityScale1001:.8,
      diamondBaseFoundation1001:true,footprintCollision1001:true,
      upperFadeOnly1001:true,surveyedEmptyPlot1001:true,
      groundedFence1001:true,orderedDistrictDecor1001:true,
      bridgeSign1001:true,fpsFrameCut1001:true,
      everyPlotYard1002:true,districtYardBeds1002:true,
      frontFenceSeated1002:true,gatePosts1002:true,
      duplicatePlotLabelDeleted1002:true,
      builderThroughConstruction1002:true,
      drawnBodyTruth1003:true,cachedGroundJoin1003:true,
      softUpperFade1003:true,fallbackFenceSolid1003:true,
      noInvisibleBody1003:true,noInvisibleBridge1003:true,
      districtGardenClear1004:true,districtGardenPatterns1004:10,
      entrancePropsOffRoad1004:true,groundChunkCulled1004:true,
      staticPropEntities1004:true,
      stageTruth1005:true,stageFoundationOnly1005:true,
      stageFrameOnly1005:true,stageWallsNoRoof1005:true,
      stageLabelOnStage1005:true,cityAtlasOutside1005:false,
      bridgeDeckToRails1005:true,
      stageFootprint1006:true,foundationFootprint1006:true,
      framePostsOpenInterior1006:true,
      stageGroundJoin1006:true,stageHeroFade1006:true,
      stageClickTarget1006:true,nearBuildingQuality1006:true,
      depthLayers1007:true,foundationGround1007:true,
      stageDesignGround1007:true,bridgeDeckGround1007:true,
      fenceDepthSplit1007:true,plotGroundBodyFront1007:true,
      heroReadableDepth1007:true,
      stonePlaza1008:true,ovalPlazaDeleted1008:true,
      roundLampLight1008:true,placePillSync1008:true,
      minimapPillAligned1008:true,bridgeGateGap1008:true,
      fpsAdaptiveOutside1008:true,halfResGroundLow1008:true,
      cleanAtlas1009:true,pinkFringeDeleted1009:true,
      cityScale1009:.72,foundationApron1009:true,
      softRoadEdge1009:true,groundedSigns1009:true,
      bridgeVisible1009:true,pillFrameSync1009:true,
      solidMemo1009:true,heroGrounded1009:true,
      staticEntityCache1009:true,
      scaledHousePieces1010:true,tightFenceRuns1010:true,
      groundChunkFallback1010:true,districtGroundDetail1010:true,
      cameraRange1010:true,nearLabels1010:true,
      straightBridge1010:true,bridgeCount1010:18,
      unwarpedBridge1011:true,bridgeCount1011:30,
      bridgesPerCanalDistrict1011:5,bridgeAspect1011:true,
      gardenBridgePaths1011:true,hallClearBridge1011:true,
      envPropSprite1012:true,labelSprite1012:true,
      heroAlphaReset1012:true,fenceGrounded1012:true,
      minimapClipped1012:true,plazaJoints1013:true,
      gardenBeds1013:true,labelNatural1013:true,
      foundationSeated1013:true,fenceJoined1013:true,
      lanternSoft1013:true,tightBridgeBody1014:true,
      bridgeRailDrawn1014:true,cachedYardProps1014:true,
      cachedFrontJoin1014:true,naturalBridge1015:true,
      bridgePictureDeleted1015:true,bridgeCount1015:30,
      bridgeEntranceOpen1015:true,bridgeDepth1015:true,
      bridgeDistrictAccent1015:true,bridgeAbutment1015:true,
      bridgeCount1016:50,bridgesEveryDistrict1016:true,
      canalEveryDistrict1016:true,canalSeamJoined1016:true,
      bridgesPerDistrict1016:5,signsReadable1016:true,
      heroReadableBehind1016:true,fenceShadowSeated1016:true,
      everyBridgeLabelled1016:true,
      bridgeSpan1017:true,bridgeCount1017:50,
      bridgeSideFace1017:true,bridgePiles1017:true,
      taperedApproach1017:true,livingBanks1017:true,
      bridgeClearHall1017:true,
      waterUnderBridge1018:true,minimapSpan1018:true,
      heroUnstick1018:true,thresholdNotch1018:true,
      irregularRing1018:true,labelStack1018:true,
      fullerGarden1018:true,presortedEntities1018:true,
      bridgeDepthSegments1019:true,bridgeRailDepth1019:true,
      bridgeCount1019:50,bridgeCrossable1019:true,
      bridgeRouteJoined1020:true,bridgeCount1020:50,
      plotBridgeStreetRoute1020:true,
      tightBridgePieces1020:true,
      cellSafeStaticEntities1020:true,
      frameBoundsCull1020:true,
      blueWater1020:true,publicPromenade1020:true,
      recessedCanalFence1020:true,labelFreeRow1020:true,
      plazaBase1020:true,groundHalfFirst1020:true,
      bridgeThickness1020:true,railContinuous1020:true,
      foundationContact1020:true,gatePriority1020:true,
      bridgeEntryFunnel1021:true,bridgeCount1021:50,
      bridgeRoles1022:true,bridgeCount1022:50,
      transverseDeck1022:true,straightEntry1022:true,
      gardenFlowerRail1022:true,avenueStoneCap1022:true,
      plotFootbridge1022:true,
      bridgeLanding1023:true,bridgeCount1023:50,
      bridgeWingWalls1023:true,bridgeThreshold1023:true,
      bridgeRiprap1023:true,bridgeReflection1023:true,
      bridgeDistrictMaterial1023:true,
      bridgeCamber1024:true,bridgeCount1024:50,
      bridgeHeroLift1025:true,bridgeCount1025:50,
      bridgeLivingLift1026:true,bridgeCount1026:50,
      bridgeCamberFelt1027:true,bridgeRolesDistinct1027:true,
      canalMeander1027:true,reedHeads1027:true,
      lampOnPost1027:true,bridgeRoleLabel1027:true,
      carvedSigns1027:true,hallBypass1027:true,
      gardenPlazaLane1027:true,softGarden1027:true,
      solidFencePost1027:true,minimapBridgeGlyphs1027:true,
      unstickNoJump1027:true,hallButtonAtRing1027:true,
      bridgeCount1027:50,
      legacySweepOff1028:true,clickRoute1028:true,
      deckClick1028:true,destRingOver1028:true,
      nameOnCamber1028:true,labelClamp1028:true,
      labelNoOverlap1028:true,unstickSegment1028:true,
      camberClear1028:true,heroBehindWall1028:true,
      buildingShadow1028:true,tightBlits1028:true,
      auth504Retry1028:true,bridgeCount1028:50,
      claimFast1029:true,claimNoBlockingFlush1029:true,
      authCachedEntry1030:true,authNoStrand1030:true,
      claimAuthRefresh1030:true,bridgeCount1030:50,
      bridgeTallCurvedRail1031:true,bridgeCamberFelt1031:true,
      heroNameReserved1031:true,quarterPanelBuy1031:true,
      heroShadow1031:true,noBlackOval1031:true,bridgeCount1031:50,instantCachedEntry1032:true,claimWaitsSdk1032:true,instantLocalHero1033:true,claimHedged1033:true,idlePrefetch1033:true,heroShadow1033:true,noFloatingOval1033:true,noDarkPit1033:true,bridgeMouthFree1033:true,bridgeCount1033:50,
      claimNoInProgress1029:true,bridgeCount1029:50,
      bridgeActiveRendererLift1026:true,
      bridgeFeetOnDeck1025:true,
      bridgeDeckCamber1024:true,bridgeRailCamber1024:true,
      bridgeThresholdFlat1024:true,
      blueWaterBetween1021:true,tightApron1021:true,
      strongContactShadow1021:true,ungriddedGround1021:true,
      emptyPlotPad1021:true,heroBehindLabelOnly1021:true,
      bakedSoftProps1021:true,bridgeLabelFront1021:true,
      narrowGateTrigger1011:true,sweptFence1011:true,
      streetPropsClear1011:true,uniformHeroFade1011:true,
      fullerGardens1011:true,lowFpsCull1011:true,
      bridgeClearOfHall1010:true,bridgeSouthGate1010:true,
      softDecorCullLow1008:true,
      extraButton:false,newSql:false,
      richCityV291Applied:false,
      rect:rect996,plotPos:plotPos996,hall:hall996,
      building:building996,entrance:entrance996,
      quarterEntrance:quarterEntrance996,
      quarterAt:quarterAt996,water:water996,
      onBridge:onBridge996,inWater:inWater996,
      solid:solid996,near:near996,props:props996,route:route1028,segClear:segClear1028,
      canalHalf:canalHalf997,drawBridge:drawBridge996,
      yardProps:yardProps1002,bridgeReady:bridgeReady996,
      groundJoinCache:groundJoinCache1003,
      fadeCache:fadeCache1003,
      drawHouse:drawHouse996,drawPlot:drawPlot996,
      drawFence:drawFence996,stagePiece:stagePiece1005,
      stageWidth:stageWidth1005,stageHeight:stageHeight1005,
      stageFootprint:stageFootprint1006,
      stageSolid:stageSolid1006,
      renderGround:renderGround996,entities:entities996,
      plazaPath:plazaPath1008,stonePlaza:stonePlaza1008,
      syncPlacePill:syncPlacePill1008,
      fenceSolid:fenceSolid996,groundScale:groundScale1008,
      housePieceCache:housePieceCache1010,
      fenceCanvas:fenceCanvas996,
      groundChunkDraw:groundChunkDraw1010,
      quartersNear:quartersNear996,
      groundDetail:groundDetail1010,bridges:BRIDGES1011,
      bridgeGeom:bridgeGeom1011,bridgeSpriteCache:bridgeSprite1014,
      stonePath:stonePath1017,fixHero:fixHero996,
      bridgeSegments:bridgeSegments1019,
      bridgePostYs:bridgePostYs1019,
      bridgeRoute:bridgeRoute1020,bridgeKind:bridgeKind1022,
      bridgePalette:bridgePalette1023,
      bridgeCamber:bridgeCamber1024,bridgeLift:bridgeLift1025,
      rideBridge:rideBridge1026,
      bridgePiece:bridgePiece1015,
      stoneLane:stoneLane1020,bakeSoftProp:bakeSoftProp1021};
})();

/* v1029 Eron urgent: plot purchase took very long, errored, or
   sat on "in progress". Root: claim awaited a full cloud-save
   flush first (poll up to 5s + save queue waits up to 10s, no
   timeout anywhere), then outsideRpc retried EVERY error three
   times with 900/1800ms sleeps and no per-attempt timeout, so a
   slow/504 gateway held the busy flag for a minute and every
   extra tap only said "in progress". Now: the save flush warms
   in the background when the plot panel opens; the tap itself
   goes straight to the one server-paid claim RPC with a hard
   per-attempt timeout, fast retry only on transient gateway
   errors (the RPC is idempotent: a lost response retries into
   already_owned with the true coins), deterministic errors
   answer at once, an insufficient-coins reply (earnings not
   flushed yet) flushes once and retries by itself, a lost
   response is recovered by checking ownership, double taps
   share the same flight silently (no "in progress" toast),
   the buy button disables instantly and restores on failure,
   and success opens the carpenter immediately while the map
   refresh runs in the background. No extra button, no SQL. */
(function(){
  if(typeof claimPlot==='undefined')return;
  let flight1029=null,warm1029=null,warmAt1029=0;
  const wait1029=ms=>new Promise(r=>setTimeout(r,ms));
  const transient1029=e=>/\b(502|503|504)\b|gateway|timeout|timed out|fetch|network|load failed|claim-timeout/i
    .test(String(e&&e.message||e||''));
  function directToken1037(){
    try{
      if(typeof cachedSession1030!=='function')return null;
      const ses=cachedSession1030();
      if(ses&&ses.access_token&&
         (!ses.expires_at||ses.expires_at*1000>Date.now()+5000))
        return ses.access_token;
    }catch(e){}
    return null;
  }
  async function rpcDirect1037(fn,args,ms,signal1042){
    /* v1037 claim straight to PostgREST with the cached token.
       v1042: token refresh is preflighted ONCE in claimRpc1029;
       each hedge re-waiting it stacked three refresh waits on
       the buy tap and read as stuck/in-progress. */
    const tok=directToken1037();
    if(!tok||typeof fetch==='undefined'||
       typeof SUPABASE_URL==='undefined'){
      /* v1043 root of buy stuck/in-progress: with an expired
         token this fell back to supabase.rpc with NO timeout
         and NO abort, so one hung gateway held the buy flight
         forever. Every claim attempt is hard-capped now; a
         missing token is a transient session error the hedge
         refresh path answers. */
      throw new Error('session refresh timeout');
    }
    const ctl=typeof AbortController!=='undefined'?
      new AbortController():null;
    const t=ctl?setTimeout(()=>ctl.abort(),ms):null;
    const onAbort1042=()=>{if(ctl)ctl.abort()};
    if(signal1042){if(signal1042.aborted)onAbort1042();
      else signal1042.addEventListener('abort',onAbort1042,{once:true})}
    try{
      const r=await (typeof fetch1030==='function'?fetch1030:fetch)(SUPABASE_URL+'/rest/v1/rpc/'+fn,{ /* v1099 same-origin proxy first */
        method:'POST',
        headers:{apikey:SUPABASE_PUBLISHABLE_KEY,
          Authorization:'Bearer '+tok,
          'Content-Type':'application/json'},
        body:JSON.stringify(args||{}),
        signal:ctl?ctl.signal:undefined});
      let j=null,bodyErr1054=null;
      try{j=await r.json()}catch(e){bodyErr1054=e}
      if(bodyErr1054&&r.status!==204)
        return{data:null,error:tagErr1061(new Error(
          'timeout: response body incomplete'),true)};
      if(!r.ok){const e1061=new Error(
        (j&&(j.message||j.msg))||('HTTP '+r.status));
        tagErr1061(e1061,![401,403,429].includes(r.status)&&
          transient1044(e1061));
        return{data:null,error:e1061}}
      return{data:j,error:null};
    }finally{if(t)clearTimeout(t);
      if(signal1042)signal1042.removeEventListener('abort',onAbort1042)}
  }
  function rpc1029(fn,args,ms,signal1042){
    return rpcDirect1037(fn,args,ms,signal1042);
  }
  async function claimRpc1029(d,p,tries){
    /* v1033 hedged claim: sequential 4.5+3.5+3.5s attempts
       still read as slow/stuck on a 504 gateway. The server
       claim is idempotent (already_owned, coins once), so a
       second attempt starts after 650ms and a third after
       1500ms only if none has answered; first success wins,
       deterministic answers return at once. */
    const ctls1042=[];
    const attempt1033=async()=>{
      const ctl1042=typeof AbortController!=='undefined'?
        new AbortController():null;
      if(ctl1042)ctls1042.push(ctl1042);
      try{
        const r=await rpc1029('etranom_outside_claim_v217',
          {p_district:d,p_plot:p,p_name:profileName},1600,
          ctl1042?ctl1042.signal:undefined) /* v1036 claim attempt cap shorter, hedges cover a slow gateway */;
        if(!r.error)return{ok:true,data:r.data};
        return{ok:false,error:r.error};
      }catch(e){return{ok:false,error:e}}
    };
    const run1033=async()=>{
      const delays1033=[0,200,550] /* v1036 hedges start sooner, first success wins */.slice(0,Math.max(1,tries));
      let cancelled1033=false;
      const pending1033=delays1033.map((delay,i)=>
        wait1029(delay).then(()=>cancelled1033?
          {ok:false,error:new Error('claim-cancelled')}:
          attempt1033()));
      let settled1033=0,deterministic1033=null,last1033=null;
      return await new Promise(resolve=>{
        let done1033=false;
        const finish1033=v=>{if(!done1033){done1033=true;
          /* v1042 losing hedges aborted at once: left running,
             they loaded the gateway and the next tap queued
             behind them as in-progress */
          for(const c1042 of ctls1042)try{c1042.abort()}catch(e){}
          resolve(v)}};
        for(const pr of pending1033)pr.then(r=>{
          settled1033++;
          if(r.ok)return finish1033(r);
          last1033=r.error;
          if(!transient1029(r.error)&&
             !/jwt|401|unauthorized|session/i.test(
               String(r.error&&r.error.message||r.error)))
            deterministic1033=r;
          if(deterministic1033){
            cancelled1033=true;
            return finish1033(deterministic1033);}
          if(settled1033>=pending1033.length)
            finish1033(deterministic1033||
              {ok:false,error:last1033,transient:true});
        });
      });
    };
    if(!directToken1037()&&typeof window!=='undefined'&&
       window.__etranomRefresh1030)
      await Promise.race([
        Promise.resolve(window.__etranomRefresh1030())
          .catch(()=>false),wait1029(700)]);
    /* v1041 token preflight once, then hedges are pure claim
       attempts: an expired token used to burn the whole first
       attempt cap inside every hedge and read as stuck */
    let r=await run1033();
    if(!r.ok&&/jwt|401|unauthorized|session/i.test(
        String(r.error&&r.error.message||r.error))&&
       typeof window!=='undefined'&&
       window.__etranomRefresh1030){
      await Promise.race([
        Promise.resolve(window.__etranomRefresh1030())
          .catch(()=>false),wait1029(1200)]); /* v1036 JWT refresh never holds the buy tap long */
      r=await run1033();
    }
    return r;
  }
  function warmFlush1029(){
    /* v1034 expired token refreshes while panel is open, so
       the buy tap never waits on a JWT round-trip */
    try{
      if(typeof window!=='undefined'&&
         window.__etranomRefresh1030){
        for(let i=0;i<localStorage.length;i++){
          const k=localStorage.key(i);
          if(!k||!/^sb-.*-auth-token$/.test(k))continue;
          const v=JSON.parse(localStorage.getItem(k)||'null');
          const ses=v&&(v.currentSession||v.session||v);
          if(ses&&ses.expires_at&&
             ses.expires_at*1000<=Date.now()+60000)
            window.__etranomRefresh1030();
          break;
        }
      }
    }catch(e){}
    if(typeof proofFlush292!=='function')return;
    if(warm1029&&Date.now()-warmAt1029<20000)return;
    warmAt1029=Date.now();
    warm1029=Promise.resolve(proofFlush292()).catch(()=>{});
  }
  if(typeof showPlot==='function'){
    const prevShowPlot1029=showPlot;
    showPlot=function(d,p){
      const r=prevShowPlot1029(d,p);
      try{
        const mine=typeof myPlot==='function'&&myPlot();
        if(!mine&&typeof S!=='undefined'&&S.coins>=houseCost(1))
          warmFlush1029();
      }catch(e){}
      return r;
    };
  }
  if(typeof openPanel==='function'){
    const prevOpenPanel1033=openPanel;
    openPanel=function(html,kind){
      const r=prevOpenPanel1033(html,kind);
      try{if(String(html).includes('claimPlot(')&&
         typeof S!=='undefined'&&S.coins>=houseCost(1))
        warmFlush1029()}catch(e){}
      return r;
    };
  }
  function buyButton1029(d,p,on){
    try{
      const btns=document.querySelectorAll('#panel button');
      for(const b of btns){
        const oc=b.getAttribute&&b.getAttribute('onclick')||'';
        if(oc.indexOf('claimPlot('+d+','+p+')')<0)continue;
        if(on){b.disabled=true;b.dataset.claim1029=b.innerHTML;
          b.innerHTML='🏡 …';}
        else{b.disabled=false;
          if(b.dataset.claim1029)b.innerHTML=b.dataset.claim1029;}
      }
    }catch(e){}
  }
  async function doClaim1029(d,p){
    if(typeof isCanonicalPlot959==='function'&&
       !isCanonicalPlot959(d,p))
      return toast('این زمین فعلاً فعال نیست؛ هر منطقه ۱۰ زمین فعال دارد.');
    if(typeof currentUser==='undefined'||!currentUser)
      return toast('برای خرید قطعه باید آنلاین و وارد حساب باشی.');
    if((typeof supabase==='undefined'||!supabase)&&
       !directToken1037()){ /* v1037 direct claim needs no SDK */
      /* v1032 instant cached entry can reach a plot before the
         SDK lands: wait for it behind the disabled button
         instead of erroring the purchase */
      buyButton1029(d,p,true);
      const ready1032=typeof window!=='undefined'&&
        window.__supabaseReady1032?await Promise.race([
          window.__supabaseReady1032,
          wait1029(3000).then(()=>false)]):false; /* v1036 SDK wait cap shorter */
      if(!ready1032||typeof supabase==='undefined'||!supabase){
        buyButton1029(d,p,false);
        return toast('اتصال سرور کند است؛ سکه‌ات کم نشده، دوباره بزن.');}
    }
    if(S.coins<houseCost(1))return toast('سکه کافی نیست.');
    const uid1029=typeof accountId502==='function'?accountId502():null;
    const current1029=()=>uid1029===null||
      typeof accountCurrent502!=='function'||
      accountCurrent502(uid1029);
    buyButton1029(d,p,true);
    let r=await claimRpc1029(d,p,3);
    if(!current1029())return;
    if(!r.ok&&/insufficient coins/i.test(
        String(r.error&&r.error.message||''))){
      /* earnings not in the cloud save yet: flush once, retry
         by itself, Eron never sees the error */
      if(typeof proofFlush292==='function')
        await Promise.race([Promise.resolve(proofFlush292())
          .catch(()=>{}),wait1029(1200)]); /* v1036 insufficient-coins flush cap shorter */
      if(!current1029())return;
      r=await claimRpc1029(d,p,2);
      if(!current1029())return;
    }
    if(!r.ok&&r.transient){
      /* response lost: the claim may have landed; ask the map,
         then re-claim once to read back the true coins */
      try{
        const m=await rpc1029('etranom_outside_map_v217',{},1100); /* v1036 lost-response recovery answers faster */
        const rows=m&&Array.isArray(m.data)?m.data:[];
        const mine=rows.find(v=>v.mine);
        if(mine&&mine.district===d&&mine.plot===p){
          const again=await claimRpc1029(d,p,1);
          r=again.ok?again:{ok:true,recovered1029:true,
            data:{district:d,plot:p,
              house_type:mine.house_type,already_owned:true}};
        }
      }catch(e){}
      if(!current1029())return;
    }
    if(!r.ok){
      buyButton1029(d,p,false);
      const msg=String(r.error&&r.error.message||'');
      if(/plot taken|already own/i.test(msg))
        return toast('این قطعه گرفته شده است؛ قطعهٔ خالی دیگری را انتخاب کن.');
      if(/insufficient coins/i.test(msg))
        return toast('سکهٔ ذخیرهٔ ابری کافی نیست؛ سکه‌ات کم نشده است.');
      if(/not active|bad plot/i.test(msg))
        return toast('این زمین فعلاً فعال نیست؛ هر منطقه ۱۰ زمین فعال دارد.');
      return toast('اتصال سرور کند است؛ سکه‌ات کم نشده، دوباره بزن.');
    }
    const data=r.data||{};
    const coinsKnown=isFinite(data.coins);
    if(coinsKnown)
      S.coins=Math.max(0,Math.min(999999999,Math.floor(data.coins)));
    else if(!data.already_owned&&!r.recovered1029)
      S.coins-=houseCost(1);
    if(data.save_updated_at&&typeof cloudSaveRevision!=='undefined')
      cloudSaveRevision=data.save_updated_at;
    S.plot={district:d,plot:p,type:Math.max(0,Math.min(20,
      Math.floor(+data.house_type)||0))};
    if(!S.plot.type)
      S.houseBuild={district:d,plot:p,type:0,stage:5,
        delivered:{},complete:true};
    if(typeof outsidePlots!=='undefined'&&Array.isArray(outsidePlots)){ /* v1040 occupancy true on map/minimap/fence at once, background refresh only confirms */
      const row1040={district:d,plot:p,house_type:S.plot.type,hero_name:profileName,mine:true};
      const at1040=outsidePlots.findIndex(v=>v.district===d&&v.plot===p);
      if(at1040>=0)outsidePlots[at1040]={...outsidePlots[at1040],...row1040};
      else outsidePlots.push(row1040);
    }
    if(!S.ashHome)S.ashHome={lv:1,ember:10};
    if(typeof houseSyncLegacy255==='function')houseSyncLegacy255();
    if(typeof legacySave!=='undefined'&&legacySave&&
       legacySave.ashCityV150&&coinsKnown)
      legacySave.ashCityV150.coins=S.coins;
    hud();
    /* recovered with unknown coins: never autosave local coins
       over the server-paid state */
    if(coinsKnown||!r.recovered1029)save();
    toast('🏡 قطعه مال تو شد؛ حالا پیش نجار نقشه ساختمان را انتخاب کن.');
    showCarpenter(d,p);
    if(typeof loadOutsidePlots==='function')
      Promise.resolve(loadOutsidePlots()).catch(()=>{});
  }
  claimPlot=function(d,p){
    if(flight1029){
      if(flight1029.d===d&&flight1029.p===p)
        return flight1029.promise;
      return flight1029.promise.then(()=>claimPlot(d,p));
    }
    const promise=doClaim1029(d,p)
      .catch(()=>{buyButton1029(d,p,false);
        toast('اتصال سرور کند است؛ سکه‌ات کم نشده، دوباره بزن.');})
      .finally(()=>{if(flight1029&&
        flight1029.promise===promise)flight1029=null});
    flight1029={d,p,promise};
    return promise;
  };
  window.__claimFast1029={warmFlushOnPanel:true,
    noBlockingFlush:true,attemptTimeout:true,
    transientOnlyRetry:true,idempotentRetry:true,
    insufficientFlushRetry:true,lostResponseRecovery:true,
    doubleTapSilent:true,noInProgressToast:true,hedged1033:true,hedgedFast1034:true,tokenWarm1034:true,hedgedFast1035:true,cachedBeforeSdk1035:true,hedgedSignIn1035:true,fpsCull1035:true,authSharedFlight1036:true,authNoInProgress1036:true,hedgedSignIn1036:true,claimHedged1036:true,fpsBuffer1036:true,directEntry1037:true,directClaim1037:true,claimNoSdkWait1037:true,npcScanCache1037:true,directRefresh1038:true,directAccount1038:true,directSignup1038:true,claimTokenRefresh1038:true,fpsEntityBuffer1038:true,presenceOutside1039:true,directCloudSave1039:true,joystickPredictable1039:true,routeCivic1039:true,plotGateInteract1039:true,propsOffPath1039:true,noBlackPit1039:true,stoneJoin1039:true,fenceGateTruth1039:true,minimapOcc1039:true,fpsNoSaveRestore1039:true,railCornerTruth1039:true,
      singleGoldRing1039:true,emptyPadSoil1039:true,presenceRecover1040:true,cloudSaveRetry1040:true,fpsEntityIso1040:true,claimOccupancyInstant1040:true,entryBeforeSdk1041:true,cloudSaveScope1041:true,directCreate1041:true,claimTokenPreflight1041:true,occSigOwnClaim1041:true,labelBoxPool1041:true,quarterBand1041:true,bridgeSignLanding1041:true,cityClickTangent1041:true,positionPreserved1041:true,entryFormBeforeSdk1042:true,hedgeAbort1042:true,claimNoHedgeRefresh1042:true,fpsStaticMerge1042:true,groundCachePerScene1042:true,bridgeSignShadow1042:true,entryAccountRetry1043:true,claimNoUnboundedSdk1043:true,panelFpsThrottle1043:true,bridgeArchRibs1043:true,
    buttonInstant:true,carpenterImmediate:true,
    mapRefreshBackground:true,extraButton:false,newSql:false};
})();

/* v1044 Eron: plot purchase always said "server connection is
   slow" and every purchase/action must be instant. Root: each
   claim attempt was capped at 1600ms and three hedges ran in
   parallel on the same locked save/plot rows, so a healthy
   2-4s Supabase reply was aborted by the client itself and
   reported as slow; market/house/guild/mail actions also
   awaited a full cloud-save flush (poll up to 5s + save queue)
   before their RPC even started. Now the tap itself is the
   purchase: local validation, coins/plot/occupancy applied and
   the carpenter opened in the same frame, while ONE sequential
   confirm (7s cap, no lock contention) runs behind it with
   background retries and a persisted pending record; only a
   deterministic server answer rolls back, with the exact
   reason. Insufficient cloud coins rolls back, flushes for
   real, retries once and reapplies on success. Flush-before-
   action is warm-only everywhere (panel open warms it), market
   and echo go direct with the cached token and queue silently,
   and no "in progress"/"server slow" toast can reach Eron. */
(function(){
  const wait1044=ms=>new Promise(r=>setTimeout(r,ms));
  const transient1044=e=>/\b(429|502|503|504)\b|gateway|timeout|timed out|fetch|network|load failed|abort|session|jwt|401|403|unauthorized|rate limit/i
    .test(String(e&&e.message||e||''));
  /* v1061 not-sent = request provably never executed (safe
     to resend); ambiguous = may have committed server-side */
  const notSent1044=e=>!!(e&&(e.notSent1061||
    /session|jwt|\b401\b|\b403\b|\b429\b|unauthorized|rate limit/i
      .test(String(e.message||e||''))));
  const ambiguous1044=e=>transient1044(e)&&!notSent1044(e);
  /* v1146 Eron live: «خرید در سرور ثبت نشد» -- probed the
     live RPC read-only (anon, no auth user, cannot insert):
     the function EXISTS in the schema cache and the arg
     names/types are accepted; anon gets 401 code 42501
     'permission denied for function
     etranom_outside_claim_v217'. That message carries no
     401/jwt text, so transient1044 (message-only) classified
     it definitive and rolled the purchase back for good.
     A permission/auth/function answer means the request ran
     without the authenticated role (stale/anon-role token)
     or the grant/schema cache is not healed yet -- never a
     refusal of THIS purchase. Keep ownership+pending,
     refresh the session for a fresh authenticated token and
     keep confirming calmly; only plot-taken / not-active /
     insufficient-after-flush may roll back. */
  const claimAuth1146=e=>!!e&&(
    [401,403,404].includes(e.status1145)||
    /^(42501|PGRST202|PGRST301)$/.test(e.code1145||'')||
    /permission denied|PGRST202|does not exist|not authenticated|jwt|unauthorized/i
      .test(String(e.message||e||'')));
  const claimArgs1146=(d,p)=>({p_district:Math.floor(d),
    p_plot:Math.floor(p),
    p_name:String(profileName||'').slice(0,40)});
  const claimRefresh1146=async()=>{
    if(window.__etranomRefresh1030)
      await Promise.race([window.__etranomRefresh1030()
        .catch(()=>false),wait1044(3000)]);};
  const tagErr1061=(e,amb)=>{try{e.ambiguous1061=!!amb;
    e.notSent1061=!amb}catch(x){}return e};
  /* v1062 durable pending-confirm journal (see header);
     v1064 per-record keys + cross-tab single sender */
  const PEND1062='etranom-pending-confirm-1062';
  const PEND1064='etranom-pending-confirm-1064:';
  const tab1064=(()=>{try{
      let t=sessionStorage.getItem('etranom-tab-1064');
      if(!t){t='t'+Date.now().toString(36)+
        Math.floor(Math.random()*1e9).toString(36);
        sessionStorage.setItem('etranom-tab-1064',t)}
      return t;
    }catch(e){return 't'+Date.now().toString(36)+
      Math.floor(Math.random()*1e9).toString(36)}})();
  const pendHandlers1062={},pendActive1062=new Set();
  const pendLockRelease1064=new Map();
  let pendResuming1062=false,pendSeq1062=0;
  const pendClone1062=v=>v==null?v:
    JSON.parse(JSON.stringify(v));
  const pendKey1064=id=>PEND1064+encodeURIComponent(id);
  function pendReadOne1064(id){
    try{
      if(typeof localStorage==='undefined'||!id)return null;
      const r=JSON.parse(
        localStorage.getItem(pendKey1064(id))||'null');
      return r&&r.id===id&&r.kind?r:null;
    }catch(e){return null}
  }
  function pendWriteOne1064(rec){
    try{
      if(typeof localStorage==='undefined'||!rec||!rec.id)
        return false;
      /* v1074 never resurrect a journal record a fresh
         start in another tab just cleared */
      if(typeof staleFresh1074==='function'&&
         staleFresh1074(rec.uid))return false;
      localStorage.setItem(pendKey1064(rec.id),
        JSON.stringify(rec));
      return true;
    }catch(e){return false}
  }
  function pendRead1062(){
    const byId=new Map();
    try{
      if(typeof localStorage==='undefined')return[];
      if(isFinite(localStorage.length)&&
         typeof localStorage.key==='function'){
        for(let i=0;i<localStorage.length;i++){
          const k=localStorage.key(i);
          if(!k||!k.startsWith(PEND1064))continue;
          try{
            const r=JSON.parse(localStorage.getItem(k)||'null');
            if(r&&r.id&&r.kind)byId.set(r.id,r);
          }catch(e){}
        }
      }
      const legacy=JSON.parse(
        localStorage.getItem(PEND1062)||'[]');
      if(Array.isArray(legacy)&&legacy.length){
        let migrated=true;
        for(const r of legacy){
          if(!r||!r.id||!r.kind)continue;
          if(!byId.has(r.id)){
            byId.set(r.id,r);
            if(!pendWriteOne1064(r))migrated=false;
          }
        }
        if(migrated)localStorage.removeItem(PEND1062);
      }
    }catch(e){}
    return[...byId.values()];
  }
  function pendWrite1062(a){
    const keep=new Set();
    for(const r of a||[]){
      if(r&&r.id&&r.kind){
        keep.add(r.id);pendWriteOne1064(r);
      }
    }
    try{
      if(typeof localStorage!=='undefined'&&
         isFinite(localStorage.length)&&
         typeof localStorage.key==='function'){
        for(let i=localStorage.length-1;i>=0;i--){
          const k=localStorage.key(i);
          if(k&&k.startsWith(PEND1064)&&
             !keep.has(decodeURIComponent(
               k.slice(PEND1064.length))))
            localStorage.removeItem(k);
        }
      }
    }catch(e){}
  }
  function pendUid1062(){
    try{
      if(typeof accountId502==='function'){
        const u=accountId502();if(u)return u;
      }
    }catch(e){}
    return typeof currentUser!=='undefined'&&currentUser?
      currentUser.id:null;
  }
  /* v1074 stale-tab pending-confirm invalidation: v1073
     blocked a stale tab's saves/taps, but its queued
     confirms still resumed on the 5s watcher/focus/online
     and its claim confirm loop kept retrying -- after a
     fresh start in another tab deleted the hero, the stale
     tab could still land a plot/market/carpenter confirm
     for the deleted hero, and journal writes could
     resurrect records the fresh start had just cleared.
     Every resume/RPC/journal write now checks the same
     account-bound fresh-start record against this tab's
     boot; a stale tab stops silently and reloads into
     hero creation. The reloaded/new tab boots after the
     record and confirms normally. */
  const boot1074=Date.now();
  function staleFresh1074(uid){
    try{
      if(typeof localStorage==='undefined')return false;
      const v=JSON.parse(localStorage.getItem(
        'etranom-fresh-start-1073')||'null');
      const u=uid||pendUid1062();
      return !!(v&&u&&v.uid===u&&v.at>boot1074);
    }catch(e){return false}
  }
  function invalidateFresh1074(uid){
    if(!staleFresh1074(uid))return false;
    if(typeof window!=='undefined'){
      window.__etranomFreshStart=true;
      try{if(typeof location!=='undefined'&&location.reload)
        location.reload()}catch(e){}
    }
    return true;
  }
  if(typeof window!=='undefined')
    window.__staleFresh1074=staleFresh1074;
  function pendHoldLock1064(id){
    try{
      if(typeof navigator==='undefined'||!navigator.locks||
         !navigator.locks.request||
         pendLockRelease1064.has(id))return;
      let release;
      const held=new Promise(r=>{release=r});
      pendLockRelease1064.set(id,release);
      navigator.locks.request(
        'etranom-pending-1064:'+id,
        ()=>held).catch(()=>{
          pendLockRelease1064.delete(id)});
    }catch(e){}
  }
  function pendDropLock1064(id){
    const release=pendLockRelease1064.get(id);
    if(release){
      pendLockRelease1064.delete(id);
      try{release()}catch(e){}
    }
  }
  function pendAdd1062(rec){
    rec=pendClone1062(rec)||{};
    rec.id=rec.id||('p'+Date.now().toString(36)+
      (++pendSeq1062).toString(36)+
      Math.floor(Math.random()*1e6).toString(36));
    rec.uid=rec.uid||pendUid1062();
    rec.hero=rec.hero||(typeof profileName!=='undefined'?
      profileName:null)||
      (typeof S!=='undefined'&&S?S.heroName:null)||null;
    rec.at=rec.at||Date.now();
    rec.state=rec.state||'queued';
    rec.owner1064=tab1064;
    rec.leaseUntil1064=Date.now()+20000;
    pendWriteOne1064(rec);
    pendActive1062.add(rec.id);
    pendHoldLock1064(rec.id);
    return rec;
  }
  function pendSet1062(id,patch){
    if(!id)return;
    const r=pendReadOne1064(id)||
      pendRead1062().find(v=>v.id===id);
    if(!r)return; /* never resurrect a removed record */
    Object.assign(r,patch);
    if(r.owner1064===tab1064)
      r.leaseUntil1064=Date.now()+20000;
    pendWriteOne1064(r);
  }
  function pendRemove1062(id){
    if(!id)return;
    pendActive1062.delete(id);
    pendDropLock1064(id);
    try{
      if(typeof localStorage!=='undefined'){
        localStorage.removeItem(pendKey1064(id));
        const legacy=JSON.parse(
          localStorage.getItem(PEND1062)||'[]');
        if(Array.isArray(legacy)&&
           legacy.some(r=>r&&r.id===id))
          localStorage.setItem(PEND1062,JSON.stringify(
            legacy.filter(r=>!r||r.id!==id)));
      }
    }catch(e){}
  }
  function pendRelease1062(id){
    if(!id)return;
    pendActive1062.delete(id);
    pendDropLock1064(id);
    const r=pendReadOne1064(id);
    if(r&&r.owner1064===tab1064){
      delete r.owner1064;delete r.leaseUntil1064;
      pendWriteOne1064(r);
    }
  }
  function pendClaimNext1062(kind){
    const n=window.__pending1062Next;
    if(n&&n.kind===kind){
      window.__pending1062Next=null;
      pendActive1062.add(n.id);
      pendSet1062(n.id,{owner1064:tab1064,
        leaseUntil1064:Date.now()+20000});
      pendHoldLock1064(n.id);
      return n.id;
    }
    return null;
  }
  async function pendClaim1064(rec){
    /* Web Lock first: a live originating/resuming tab holds
       it until the record ends; a closed tab releases it at
       once. Verified lease is the no-Web-Locks fallback. */
    try{
      if(typeof navigator!=='undefined'&&navigator.locks&&
         navigator.locks.request){
        let release,signal,abandoned=false;
        const held=new Promise(r=>{release=r});
        const acquiredP=new Promise(r=>{signal=r});
        const req=navigator.locks.request(
          'etranom-pending-1064:'+rec.id,
          {ifAvailable:true},async lock=>{
            if(!lock){signal(false);return false}
            if(abandoned){signal(false);return false}
            pendLockRelease1064.set(rec.id,release);
            signal(true);
            await held;
            return true;
          });
        req.catch(()=>signal(false));
        const acquired=await Promise.race([
          acquiredP,
          wait1044(250).then(()=>false)]);
        if(!acquired){
          abandoned=true;
          pendDropLock1064(rec.id);
          return null;
        }
        const cur=pendReadOne1064(rec.id)||rec;
        cur.owner1064=tab1064;
        cur.leaseUntil1064=Date.now()+20000;
        pendWriteOne1064(cur);
        return cur;
      }
    }catch(e){}
    const cur=pendReadOne1064(rec.id)||
      pendRead1062().find(r=>r.id===rec.id);
    if(!cur)return null;
    if(cur.owner1064&&cur.owner1064!==tab1064&&
       cur.leaseUntil1064>Date.now())return null;
    cur.owner1064=tab1064;
    cur.leaseUntil1064=Date.now()+20000;
    pendWriteOne1064(cur);
    await wait1044(35);
    const verify=pendReadOne1064(rec.id);
    return verify&&verify.owner1064===tab1064?verify:null;
  }
  async function pendResume1062(){
    if(pendResuming1062)return;
    /* v1071 a queued confirm never resumes into a fresh-start
       delete or a sign-out already in progress */
    if(typeof window!=='undefined'&&
       (window.__accountTransition1071||
        window.__etranomFreshStart||
        (window.__accountTransitionActive1072&&
         window.__accountTransitionActive1072())))return;
    if(invalidateFresh1074())return; /* v1074 */
    const uid=pendUid1062();
    if(!uid||typeof currentUser==='undefined'||!currentUser)
      return;
    if(window.__accountPending1033===uid)return;
    if(typeof S==='undefined'||!S)return;
    const hero=(typeof profileName!=='undefined'&&
      profileName)||S.heroName||null;
    const due=pendRead1062().filter(r=>
      r.uid===uid&&(!r.hero||!hero||r.hero===hero)&&
      pendHandlers1062[r.kind]&&!pendActive1062.has(r.id));
    if(!due.length)return;
    pendResuming1062=true;
    try{
      const groups={};
      for(const r of due)(groups[r.kind]=
        groups[r.kind]||[]).push(r);
      await Promise.all(Object.values(groups).map(
        async list=>{
          for(const r of list){
            if(pendUid1062()!==uid)return;
            if(invalidateFresh1074(uid))return; /* v1074 */
            const claimed=await pendClaim1064(r);
            if(!claimed)continue; /* another tab sends it */
            if(invalidateFresh1074(uid))return; /* v1074 */
            pendActive1062.add(r.id);
            try{await pendHandlers1062[r.kind](claimed)}
            catch(e){}
            finally{pendRelease1062(r.id)}
          }
        }));
    }finally{pendResuming1062=false}
  }
  if(typeof window!=='undefined'){
    window.__pending1062={add:pendAdd1062,set:pendSet1062,
      remove:pendRemove1062,release:pendRelease1062,
      claimNext:pendClaimNext1062,read:pendRead1062,
      resume:pendResume1062,
      register:(kind,fn)=>{pendHandlers1062[kind]=fn},
      key:PEND1062,perRecordKey1064:PEND1064,tab1064,
      crossTabLease1064:true,perRecordJournal1064:true,
      durableConfirm1062:true,
      ambiguousResumeReconciles1062:true,
      unsentResumeSendsOnce1062:true};
    if(typeof addEventListener==='function'){
      addEventListener('online',()=>pendResume1062());
      addEventListener('pageshow',()=>pendResume1062());
      addEventListener('focus',()=>pendResume1062());
    }
    if(typeof document!=='undefined'&&
       document.addEventListener)
      document.addEventListener('visibilitychange',()=>{
        if(!document.hidden)pendResume1062()});
    if(typeof setInterval==='function')
      setInterval(()=>{
        /* heartbeat only records this tab is confirming */
        for(const id of pendActive1062){
          const r=pendReadOne1064(id);
          if(r&&r.owner1064===tab1064){
            r.leaseUntil1064=Date.now()+20000;
            pendWriteOne1064(r);
          }
        }
        if(!document.hidden)pendResume1062();
      },8000); /* v1238 heartbeat batched, lease 20s kept */
    setTimeout(()=>pendResume1062(),1200);
  }
  function token1044(){
    try{
      if(typeof cachedSession1030!=='function')return null;
      const ses=cachedSession1030();
      /* v1145 a cached session of ANOTHER account must never
         register this hero's purchase to that account */
      if(ses&&ses.access_token&&
         (typeof currentUser==='undefined'||!currentUser||
          (ses.user&&ses.user.id===currentUser.id))&&
         (!ses.expires_at||ses.expires_at*1000>Date.now()+5000))
        return ses.access_token;
    }catch(e){}
    return null;
  }
  async function rpc1044(fn,args,ms){
    /* v1071 root: the instant layer is the LAST script, so it
       replaced the very functions the v299/v300/v301 drain
       wrappers had wrapped -- a purchase/action tap during a
       fresh-start delete or sign-out drain bypassed the block,
       applied optimistically and could land after the delete
       or after the session was gone. The confirm RPC now
       pauses as not-sent (calm retry, never a rollback, no
       slow/in-progress toast) until the transition ends. */
    if(typeof window!=='undefined'&&
       (window.__accountTransition1071||
        window.__etranomFreshStart||
        (window.__accountTransitionActive1072&&
         window.__accountTransitionActive1072())))
      throw tagErr1061(
        new Error('session refresh pending'),false);
    if(invalidateFresh1074()) /* v1074 deleted hero confirm */
      throw tagErr1061(
        new Error('session refresh pending'),false);
    const tok=token1044();
    if(!tok)throw tagErr1061(new Error('session refresh pending'),false);
    const ctl=typeof AbortController!=='undefined'?
      new AbortController():null;
    const t=ctl?setTimeout(()=>ctl.abort(),ms||7000):null;
    try{
      const r=await (typeof fetch1030==='function'?fetch1030:fetch)(SUPABASE_URL+'/rest/v1/rpc/'+fn,{ /* v1099 same-origin proxy first */
        method:'POST',
        headers:{apikey:SUPABASE_PUBLISHABLE_KEY,
          Authorization:'Bearer '+tok,
          'Content-Type':'application/json'},
        body:JSON.stringify(args||{}),
        signal:ctl?ctl.signal:undefined});
      let j=null,bodyErr1054=null;
      try{j=await r.json()}catch(e){bodyErr1054=e}
      if(bodyErr1054&&r.status!==204)
        return{data:null,error:new Error(
          'timeout: response body incomplete')};
      if(!r.ok){const e1145=new Error(
        (j&&(j.message||j.msg))||('HTTP '+r.status));
        e1145.status1145=r.status;
        e1145.code1145=j&&(j.code||j.error_code)||'';
        return{data:null,error:e1145}}
      return{data:j,error:null};
    }finally{if(t)clearTimeout(t)}
  }
  async function realFlush1044(){
    window.__instantFlush1044=true;
    try{
      if(typeof saveCloudNow!=='function')return false;
      /* v1145 the flush used to report done while the account
         read still blocked the cloud save, so the claim retry
         met the same stale cloud coins/save and rolled back
         for good: wait the account read out, then prove the
         save landed before retrying the purchase */
      for(let i1145=0;i1145<200&&
          typeof currentUser!=='undefined'&&currentUser&&
          window.__accountPending1033===currentUser.id;i1145++)
        await wait1044(100);
      clearTimeout(cloudSaveTimer);
      /* v1058 a flush that stops waiting after 3s is not real:
         the base save drops a non-keepalive call while a longer
         keepalive flight runs, so earnings never landed and the
         claim retry met the same insufficient cloud coins. Wait
         the running save out, then carry the latest state; if a
         parallel flight started meanwhile, go again. */
      let landed1145=false;
      for(let round1058=0;round1058<6;round1058++){
        for(let i=0;i<300&&typeof cloudSaving!=='undefined'&&
            cloudSaving;i++)await wait1044(100);
        landed1145=await saveCloudNow()===true;
        if(landed1145&&
           (typeof cloudSaving==='undefined'||!cloudSaving))
          break;
        if(!landed1145)await wait1044(700);
      }
      return landed1145;
    }catch(e){return false}
    finally{window.__instantFlush1044=false}
  }
  /* flush-before-action never blocks a tap again */
  if(typeof houseFlush255==='function'){
    houseFlush255=function(){
      if(!window.__instantPending1044&&
         typeof saveCloudNow==='function')
        Promise.resolve(saveCloudNow()).catch(()=>{});
      return Promise.resolve();
    };
  }
  /* house RPC direct + one real-flush retry on stale cloud state */
  if(typeof houseRpc255==='function'){
    houseRpc255=async function(fn,args){
      if(typeof currentUser==='undefined'||!currentUser)
        return{ok:false,missing:false,offline:true,
          error:{message:'not logged in'}};
      const uid=typeof accountId502==='function'?accountId502():null;
      const cur=()=>uid===null||
        typeof accountCurrent502!=='function'||
        accountCurrent502(uid);
      for(let attempt=0;;attempt++){
        try{
          if(!token1044()&&window.__etranomRefresh1030)
            await Promise.race([window.__etranomRefresh1030()
              .catch(()=>false),wait1044(2500)]);
          const r=await rpc1044(fn,args,7000);
          if(!cur())return{ok:false,stale:true};
          if(!r.error){
            if(r.data&&r.data.save_updated_at&&
               typeof cloudSaveRevision!=='undefined')
              cloudSaveRevision=r.data.save_updated_at;
            if(r.data&&r.data.already_chosen&&
               !isFinite(r.data.coins)){
              r.data.coins=S.coins;r.data.coin_cost=0}
            return{ok:true,data:r.data};
          }
          const m=String(r.error.message||'');
          if(attempt===0&&/insufficient|not enough|missing/i
               .test(m)&&!window.__instantPending1044){
            await realFlush1044();continue}
          if(ambiguous1044(r.error))
            /* v1061 may have committed: never resend the
               carpenter choice/deliver, reconcile read-only */
            return{ok:false,missing:false,offline:true,
              ambiguous1061:true,error:r.error};
          if(transient1044(r.error)){
            if(window.__etranomRefresh1030)
              window.__etranomRefresh1030().catch(()=>{});
            await wait1044(Math.min(60000,
              800*Math.pow(2,Math.min(attempt,6))));continue}
          return{ok:false,missing:false,error:r.error};
        }catch(e){
          if(ambiguous1044(e))
            return{ok:false,missing:false,offline:true,
              ambiguous1061:true,error:e};
          if(transient1044(e)){
            if(window.__etranomRefresh1030)
              window.__etranomRefresh1030().catch(()=>{});
            await wait1044(Math.min(60000,
              800*Math.pow(2,Math.min(attempt,6))));continue}
          return{ok:false,missing:false,offline:true,error:e};
        }
      }
    };
  }
  /* outside map/upgrade direct, one quiet transient retry */
  if(typeof outsideRpc==='function'){
    outsideRpc=async function(fn,args){
      const uid=typeof accountId502==='function'?accountId502():null;
      for(let attempt=0;attempt<2;attempt++){
        try{
          if(!token1044()&&window.__etranomRefresh1030)
            await Promise.race([window.__etranomRefresh1030()
              .catch(()=>false),wait1044(2500)]);
          const r=await rpc1044(fn,args,5000);
          if(r.error)throw r.error;
          return uid===null||
            typeof accountCurrent502!=='function'||
            accountCurrent502(uid)?r.data:null;
        }catch(e){
          if(attempt===0&&transient1044(e)){
            await wait1044(600);continue}
          return null;
        }
      }
      return null;
    };
  }
  /* market + echo: direct, no flush wait, silent queue */
  let mktFlight1044=null;
  if(typeof mktRpc==='function'){
    mktRpc=function(name,args,ok){
      const rec1062=pendClaimNext1062('market')||
        (typeof currentUser!=='undefined'&&currentUser?
          pendAdd1062({kind:'market',fn:name,args,ok}).id:null);
      const run=async()=>{
        if(typeof currentUser==='undefined'||!currentUser){
          pendRelease1062(rec1062);
          toast('برای بازار خاکستر باید آنلاین و وارد حساب باشی.');
          return false; /* v1063 exact outcome for rollback */
        }
        const uid=accountId502();
        let outcome1063=null;
        for(let attempt1060=0;;attempt1060++)try{
          if(!token1044()&&window.__etranomRefresh1030)
            await Promise.race([window.__etranomRefresh1030()
              .catch(()=>false),wait1044(2500)]);
          pendSet1062(rec1062,{state:'sending'});
          const r=await rpc1044(name,args,7000);
          if(r.error)throw r.error;
          if(!accountCurrent502(uid)){
            pendRelease1062(rec1062);return null}
          const row=Array.isArray(r.data)?r.data[0]:r.data;
          mktApply(row);
          if(row&&row.expired)toast(
            '⏰ این پیمان منقضی شده بود و کالا به فرستنده برگشت.');
          else if(ok)toast(ok); /* v1086 */
          pendRemove1062(rec1062);
          outcome1063=true;
          break;
        }catch(e){
          if(!accountCurrent502(uid)){
            pendRelease1062(rec1062);return null}
          if(ambiguous1044(e)){
            /* v1061 market tap may have committed: keep the
               optimistic buy/list/bid, never send it twice,
               no rollback, no slow/in-progress toast */
            if(typeof save==='function')save();
            pendRemove1062(rec1062);
            outcome1063='ambiguous';
            break;
          }
          if(transient1044(e)){
            pendSet1062(rec1062,{state:'unsent'});
            if(window.__etranomRefresh1030)
              window.__etranomRefresh1030().catch(()=>{});
            await wait1044(Math.min(60000,
              800*Math.pow(2,Math.min(attempt1060,6))));
            continue;
          }
          pendRemove1062(rec1062);
          toast('🏺 انجام نشد: '+mktErr(e));
          outcome1063=false;
          break;
        }
        /* v1504 item9: direct market RPC never invalidated the
           15s panel cache (the original mktRpc did), so after a
           listing/buy the refreshed panel served the pre-action
           body: own listing invisible, item count stale until
           reload. Drop the cache before the refresh. */
        window.__mktCache1250=null;
        if(accountCurrent502(uid)&&
           typeof panelKind486!=='undefined'&&
           panelKind486==='market'&&
           typeof showMarket==='function')
          showMarket(mktTab);
        return outcome1063;
      };
      mktFlight1044=(mktFlight1044||Promise.resolve())
        .then(run,run);
      return mktFlight1044;
    };
  }
  let echoFlight1044=null;
  if(typeof echoRpc==='function'){
    echoRpc=function(name,args,ok){
      const rec1062=pendClaimNext1062('echo')||
        (typeof currentUser!=='undefined'&&currentUser?
          pendAdd1062({kind:'echo',fn:name,args,ok}).id:null);
      const run=async()=>{
        if(typeof currentUser==='undefined'||!currentUser){
          pendRelease1062(rec1062);
          return toast('برای نبرد پژواک باید آنلاین و وارد حساب باشی.'),null;
        }
        const uid=accountId502();
        for(let attempt1060=0;;attempt1060++)try{
          if(!token1044()&&window.__etranomRefresh1030)
            await Promise.race([window.__etranomRefresh1030()
              .catch(()=>false),wait1044(2500)]);
          pendSet1062(rec1062,{state:'sending'});
          const r=await rpc1044(name,args,7000);
          if(r.error)throw r.error;
          if(!accountCurrent502(uid)){
            pendRelease1062(rec1062);return null}
          const row=Array.isArray(r.data)?r.data[0]:r.data;
          echoApply(row&&row.state);
          if(ok)toast(ok);
          pendRemove1062(rec1062);
          return row;
        }catch(e){
          if(!accountCurrent502(uid)){
            pendRelease1062(rec1062);return null}
          if(ambiguous1044(e)){
            /* v1061 echo tap may have committed: no resend */
            if(typeof save==='function')save();
            pendRemove1062(rec1062);
            return null;
          }
          if(transient1044(e)){
            pendSet1062(rec1062,{state:'unsent'});
            if(window.__etranomRefresh1030)
              window.__etranomRefresh1030().catch(()=>{});
            await wait1044(Math.min(60000,
              800*Math.pow(2,Math.min(attempt1060,6))));
            continue;
          }
          pendRemove1062(rec1062);
          toast('🌀 انجام نشد: '+echoErr(e));
          return null;
        }
      };
      echoFlight1044=(echoFlight1044||Promise.resolve())
        .then(run,run);
      return echoFlight1044;
    };
  }
  /* warm the cloud save when an action panel opens */
  const warm1044=()=>{if(!window.__instantPending1044&&
    typeof saveCloudNow==='function')
    Promise.resolve(saveCloudNow()).catch(()=>{})};
  if(typeof showMarket==='function'){
    const prev=showMarket;
    showMarket=function(...a){warm1044();return prev(...a)};
  }
  if(typeof showCarpenter==='function'){
    const prev=showCarpenter;
    showCarpenter=function(...a){warm1044();return prev(...a)};
  }
  /* instant plot purchase */
  const PEND1044='etranom-pending-claim-1044';
  let confirming1044=false;
  function applyClaim1044(d,p,cost,deduct){
    if(deduct)S.coins=Math.max(0,S.coins-cost);
    S.plot={district:d,plot:p,type:0};
    S.houseBuild={district:d,plot:p,type:0,stage:5,
      delivered:{},complete:true};
    if(typeof outsidePlots!=='undefined'&&
       Array.isArray(outsidePlots)){
      const row={district:d,plot:p,house_type:0,
        hero_name:profileName,mine:true};
      const at=outsidePlots.findIndex(
        v=>v.district===d&&v.plot===p);
      if(at>=0)outsidePlots[at]={...outsidePlots[at],...row};
      else outsidePlots.push(row);
    }
    if(!S.ashHome)S.ashHome={lv:1,ember:10};
    if(typeof houseSyncLegacy255==='function')
      houseSyncLegacy255();
    if(typeof legacySave!=='undefined'&&legacySave&&
       legacySave.ashCityV150)
      legacySave.ashCityV150.coins=S.coins;
    hud();save();
    /* v1145 ownership+coins on disk in the same frame, so a
       reload/close right after the tap cannot lose them */
    try{if(typeof flushLocalSave1046==='function')
      flushLocalSave1046(true)}catch(e){}
  }
  function rollback1044(d,p,cost,msg,keepPending1058){
    /* v1058 the insufficient-coins flush-retry rolls back only
       to flush earnings; pending must stay set (and the record
       kept) so a carpenter choice queued behind the claim keeps
       waiting instead of exiting into a no-plot snapshot restore */
    if(!keepPending1058){
      window.__instantPending1044=0;
      try{localStorage.removeItem(PEND1044)}catch(e){}
    }
    if(S.plot&&S.plot.district===d&&S.plot.plot===p){
      S.coins+=cost;S.plot=null;S.houseBuild=null;
      if(typeof outsidePlots!=='undefined'&&
         Array.isArray(outsidePlots)){
        const at=outsidePlots.findIndex(
          v=>v.district===d&&v.plot===p&&v.mine);
        if(at>=0)outsidePlots.splice(at,1);
      }
      if(typeof houseSyncLegacy255==='function')
        houseSyncLegacy255();
      hud();save();
    }
    if(msg)toast(msg);
    if(!keepPending1058&&typeof showPlot==='function')
      showPlot(d,p); /* v1058 flush-retry keeps the carpenter
      panel the player is looking at */
  }
  let confirmFlight1044=null;
  const confirmKeys1055=new Set();
  function confirm1044(d,p,cost,uid){
    /* v1055 duplicate online/resume calls share the one
       confirm flight; queueing copies only loaded the gateway */
    const key1055=uid+':'+d+':'+p;
    if(confirmKeys1055.has(key1055)&&confirmFlight1044)
      return confirmFlight1044;
    confirmKeys1055.add(key1055);
    confirmFlight1044=(confirmFlight1044||Promise.resolve())
      .then(()=>confirmRun1044(d,p,cost,uid),
            ()=>confirmRun1044(d,p,cost,uid))
      .finally(()=>confirmKeys1055.delete(key1055));
    window.__claimConfirm1048=confirmFlight1044; /* v1048 carpenter choose waits this exact flight */
    return confirmFlight1044;
  }
  async function confirmRun1044(d,p,cost,uid){
    confirming1044=true;
    const delays=[0,900,2200,5000,12000,30000,45000,60000];
    try{
      /* v1055 never abandon a pending instant purchase:
         transient gateway failure retries calmly behind the
         hero until success, deterministic rollback, or the
         account changes; no slow/in-progress toast */
      for(let i=0;;i++){
        const delay1055=delays[Math.min(i,delays.length-1)];
        if(delay1055)await wait1044(delay1055);
        if(typeof currentUser==='undefined'||!currentUser||
           currentUser.id!==uid)return;
        if(invalidateFresh1074(uid))return; /* v1074 */
        try{
          if(!token1044()&&window.__etranomRefresh1030)
            await Promise.race([window.__etranomRefresh1030()
              .catch(()=>false),wait1044(3000)]);
          const r=await rpc1044('etranom_outside_claim_v217',
            claimArgs1146(d,p),7000);
          if(!r.error){
            const data=r.data||{};
            /* v1059 the tap already deducted exactly once and
               cloud save waits behind this confirm, so the
               reply balance predates earnings/spending made
               while pending; overwriting S.coins with it erased
               that progress. Keep the local balance when the
               pending record proves the tap deduction; only an
               old record without that proof adopts the reply. */
            let keepLocalCoins1059=false;
            try{
              const pend1059=JSON.parse(
                localStorage.getItem(PEND1044)||'null');
              keepLocalCoins1059=!!(pend1059&&
                isFinite(pend1059.baseCoins1059));
            }catch(e){}
            if(!keepLocalCoins1059&&isFinite(data.coins))
              S.coins=Math.max(0,Math.min(999999999,
                Math.floor(data.coins)));
            if(data.save_updated_at&&
               typeof cloudSaveRevision!=='undefined')
              cloudSaveRevision=data.save_updated_at;
            window.__instantPending1044=0;
            try{localStorage.removeItem(PEND1044)}catch(e){}
            hud();save();
            if(typeof loadOutsidePlots==='function')
              Promise.resolve(loadOutsidePlots()).catch(()=>{});
            return;
          }
          const msg=String(r.error.message||'');
          if(window.__accountPending1033===uid&&
             /insufficient coins|cloud save missing/i.test(msg))
            continue; /* v1057 account read still landing: local earnings cannot flush yet, so this is not a definitive refusal; keep the instant plot/carpenter choice and confirm behind the hero instead of rolling back */
          if(/insufficient coins|cloud save missing/i.test(msg)){
            /* earnings not flushed yet: roll back, flush for
               real, retry, reapply only on success. v1058: a
               house plan chosen at the carpenter while this
               confirm was pending is captured first and restored
               on success (applyClaim alone reset it to an empty
               plot), pending stays set through the whole
               rollback/flush/retry so the queued choose keeps
               waiting, and a transient retry answer reapplies
               the optimistic claim and continues the calm loop
               instead of a final refusal. */
            const keepBuild1058=S.houseBuild&&
              S.houseBuild.district===d&&
              S.houseBuild.plot===p?
              JSON.parse(JSON.stringify(S.houseBuild)):null;
            rollback1044(d,p,cost,null,true);
            const flushed1145=await realFlush1044();
            if(!flushed1145){
              /* earnings/save never landed: not a refusal,
                 put the purchase back and keep confirming */
              applyClaim1044(d,p,cost,true);
              if(keepBuild1058){
                S.houseBuild=keepBuild1058;
                if(typeof houseSyncLegacy255==='function')
                  houseSyncLegacy255();
                hud();save();
              }
              continue;
            }
            if(typeof currentUser==='undefined'||!currentUser||
               currentUser.id!==uid)return;
            const r2=await rpc1044(
              'etranom_outside_claim_v217',
              claimArgs1146(d,p),7000)
              .catch(e=>({error:e}));
            if(!r2.error){
              applyClaim1044(d,p,cost,false);
              if(keepBuild1058){
                S.houseBuild=keepBuild1058;
                if(typeof houseSyncLegacy255==='function')
                  houseSyncLegacy255();
              }
              const data=r2.data||{};
              /* v1059 rollback refunded the cost before the
                 flush; deduct it from the CURRENT balance so
                 earnings/spending during the flush survive,
                 instead of adopting the reply balance from
                 before them. Coins still leave exactly once. */
              S.coins=Math.max(0,Math.min(999999999,
                Math.floor(S.coins||0)-cost));
              if(data.save_updated_at&&
                 typeof cloudSaveRevision!=='undefined')
                cloudSaveRevision=data.save_updated_at;
              window.__instantPending1044=0;
              try{localStorage.removeItem(PEND1044)}catch(e){}
              hud();save();
              if(keepBuild1058&&keepBuild1058.type&&
                 !keepBuild1058.complete){
                toast('🏡 قطعه و نقشه ساختمانت ثبت شد؛ مواد مرحله را به قطعه‌ات ببر.');
                if(typeof showHouseBuild253==='function')
                  showHouseBuild253(d,p);
              }else{
                toast('🏡 قطعه مال تو شد؛ حالا پیش نجار نقشه ساختمان را انتخاب کن.');
                if(typeof showCarpenter==='function')
                  showCarpenter(d,p);
              }
              if(typeof loadOutsidePlots==='function')
                Promise.resolve(loadOutsidePlots()).catch(()=>{});
              return;
            }
            const msg2=String(r2.error.message||'');
            if(/plot taken|already own/i.test(msg2)){
              window.__instantPending1044=0;
              try{localStorage.removeItem(PEND1044)}catch(e){}
              if(typeof showPlot==='function')showPlot(d,p);
              return toast('این قطعه گرفته شده است؛ سکه‌ات کم نشده است، قطعهٔ خالی دیگری را انتخاب کن.');
            }
            if(/not active|bad plot/i.test(msg2)){
              window.__instantPending1044=0;
              try{localStorage.removeItem(PEND1044)}catch(e){}
              if(typeof showPlot==='function')showPlot(d,p);
              return toast('این زمین فعلاً فعال نیست؛ سکه‌ات کم نشده است.');
            }
            if(!/insufficient coins|cloud save missing/i
                 .test(msg2)){
              /* v1146 gateway busy, permission/auth/function or
                 unknown: put the optimistic claim and chosen
                 plan back exactly and keep confirming behind
                 the hero; coins deducted once, never a final
                 rollback for an answer that is not a refusal */
              if(claimAuth1146(r2.error))
                await claimRefresh1146();
              applyClaim1044(d,p,cost,true);
              if(keepBuild1058){
                S.houseBuild=keepBuild1058;
                if(typeof houseSyncLegacy255==='function')
                  houseSyncLegacy255();
                hud();save();
              }
              continue;
            }
            window.__instantPending1044=0;
            try{localStorage.removeItem(PEND1044)}catch(e){}
            if(typeof showPlot==='function')showPlot(d,p);
            return toast('سکهٔ ذخیرهٔ ابری کافی نیست؛ سکه‌ات کم نشده است.');
          }
          if(/plot taken|already own/i.test(msg))
            return rollback1044(d,p,cost,
              'این قطعه گرفته شده است؛ سکه‌ات برگشت، قطعهٔ خالی دیگری را انتخاب کن.');
          if(/not active|bad plot/i.test(msg))
            return rollback1044(d,p,cost,
              'این زمین فعلاً فعال نیست؛ سکه‌ات برگشت.');
          /* v1146 permission/auth/function/unknown answers are
             never a definitive refusal: ownership, coins and
             the pending record stay, the session refreshes
             for a fresh authenticated token, and registration
             keeps confirming calmly behind the hero. Only
             plot-taken / not-active above (and insufficient
             after a landed flush) roll back. */
          if(claimAuth1146(r.error))
            await claimRefresh1146();
          continue;
        }catch(e){
          if(claimAuth1146(e))await claimRefresh1146();
          continue;
        }
      }
      /* unreachable in v1055: transient loop above only exits on success/rollback/account change */
    }finally{confirming1044=false}
  }
  if(typeof claimPlot==='function'){
    claimPlot=function(d,p){
      if(typeof isCanonicalPlot959==='function'&&
         !isCanonicalPlot959(d,p))
        return toast('این زمین فعلاً فعال نیست؛ هر منطقه ۱۰ زمین فعال دارد.');
      if(typeof currentUser==='undefined'||!currentUser)
        return toast('برای خرید قطعه باید آنلاین و وارد حساب باشی.');
      const mine=typeof myPlot==='function'?myPlot():S.plot;
      if(mine&&mine.district===d&&mine.plot===p){
        /* v1145 a pending purchase whose confirm flight died
           (reload/tab switch) re-kicks registration on tap
           instead of silently doing nothing */
        if(window.__instantPending1044)
          confirm1044(d,p,houseCost(1),currentUser.id);
        else if(typeof showCarpenter==='function')
          showCarpenter(d,p);
        return Promise.resolve();
      }
      if(mine)
        return toast('همین حالا یک قطعه داری؛ اول همان را بساز.');
      const occ=typeof outsidePlots!=='undefined'&&
        Array.isArray(outsidePlots)?
        outsidePlots.find(v=>v.district===d&&v.plot===p):null;
      if(occ&&!occ.mine)
        return toast('این قطعه گرفته شده است؛ قطعهٔ خالی دیگری را انتخاب کن.');
      const cost=houseCost(1);
      if(S.coins<cost)return toast('سکه کافی نیست.');
      /* v1145 claim stamps the shared house-flow key so the
         blow-through second tap cannot choose a house, but
         the claim tap itself is never eaten by an earlier
         house-flow tap (see wrap below) */
      try{if(window.__houseFlow1096)window.__houseFlow1096()}catch(e){}
      window.__instantPending1044=1;
      try{localStorage.setItem(PEND1044,JSON.stringify(
        {uid:currentUser.id,d,p,cost,at:Date.now(),owner1064:tab1064,leaseUntil1064:Date.now()+20000,
         beforeCoins1059:S.coins,
         baseCoins1059:S.coins-cost}))}catch(e){}
      applyClaim1044(d,p,cost,true);
      toast('🏡 قطعه مال تو شد؛ حالا پیش نجار نقشه ساختمان را انتخاب کن.');
      if(typeof showCarpenter==='function')showCarpenter(d,p);
      confirm1044(d,p,cost,currentUser.id);
      return Promise.resolve();
    };
  }
  /* v1056 resume a pending confirm for the whole page life:
     a busy-server entry can take far longer than the old
     21x3s watcher, and deleting the record just because the
     plot had not restored yet stranded the purchase and the
     carpenter choice behind it. Duplicate resumes share the
     one confirm flight (v1055), so the calm watcher is safe. */
  function resume1044(){
    try{
      if(window.__etranomFreshStart)return;
      if(invalidateFresh1074())return; /* v1074 */
      const raw=localStorage.getItem(PEND1044);
      if(!raw||typeof currentUser==='undefined'||!currentUser)
        return;
      const pend=JSON.parse(raw);
      if(!pend||pend.uid!==currentUser.id)return;
      if(pend.owner1064&&pend.owner1064!==tab1064&&
         pend.leaseUntil1064>Date.now()){
        window.__instantPending1044=1;
        return; /* v1064 another tab confirms this purchase */
      }
      if(pend.owner1064!==tab1064){
        pend.owner1064=tab1064;
        pend.leaseUntil1064=Date.now()+20000;
        localStorage.setItem(PEND1044,JSON.stringify(pend));
        if(!window.__claimVerify1064){
          window.__claimVerify1064=true;
          setTimeout(()=>{
            window.__claimVerify1064=false;
            resume1044();
          },40);
        }
        return;
      }
      if(confirming1044){
        pend.leaseUntil1064=Date.now()+20000;
        localStorage.setItem(PEND1044,JSON.stringify(pend));
      }
      if(S.plot&&(S.plot.district!==pend.d||
         S.plot.plot!==pend.p)){
        localStorage.removeItem(PEND1044);
        if(!confirming1044)window.__instantPending1044=0;
        return;
      }
      if(!S.plot){
        if(!(S.heroCreated||S.heroName))return;
        const keepBuild1056=S.houseBuild&&
          S.houseBuild.district===pend.d&&
          S.houseBuild.plot===pend.p?S.houseBuild:null;
        /* v1059 a restored snapshot at the exact pre-tap
           balance has not paid yet; a post-tap or later
           balance already carries the one deduction. */
        applyClaim1044(pend.d,pend.p,
          pend.cost||houseCost(1),
          isFinite(pend.beforeCoins1059)&&
            S.coins===pend.beforeCoins1059);
        if(keepBuild1056){
          S.houseBuild=keepBuild1056;save();
        }
      }
      window.__instantPending1044=1;
      confirm1044(pend.d,pend.p,pend.cost||houseCost(1),
        pend.uid);
    }catch(e){}
  }
  if(typeof window!=='undefined'&&window.addEventListener){
    window.addEventListener('online',resume1044);
    window.addEventListener('pageshow',resume1044);
    window.addEventListener('focus',resume1044);
    if(typeof document!=='undefined'&&
       document.addEventListener)
      document.addEventListener('visibilitychange',()=>{
        if(!document.hidden)resume1044();
      });
    setInterval(()=>{if(!document.hidden)resume1044()},15000); /* v1238 events resume instantly, poll is backstop only */
    resume1044();
  }
  /* no in-progress / server-slow toast ever reaches Eron */
  if(typeof toast==='function'){
    const prevToast1044=toast;
    toast=function(msg,...rest){
      if(/در حال انجام|در حال آماده‌شدن|اتصال سرور کند/.test(
           String(msg||'')))return;
      return prevToast1044(msg,...rest);
    };
  }
  window.__instantActions1044={
    claimInstantOptimistic:true,claimSequentialConfirm:true,
    claimConfirmCap7000:true,claimPendingPersisted:true,
    claimExactRollback:true,insufficientFlushRetry:true,
    flushWarmOnly:true,marketDirectSilentQueue:true,
    echoDirectSilentQueue:true,houseDirectFlushRetry:true,
    outsideDirect:true,noInProgressToast:true,
    noServerSlowToast:true,extraButton:false,newSql:false};
  if(window.__claimFast1029)
    Object.assign(window.__claimFast1029,
      {instantClaim1044:true,instantActions1044:true,
       noServerSlow1044:true});
})();

/* v1045 ALL purchases and most actions instant (Eron: plot
   purchase kept saying "server connection slow" -- what has
   that to do with it; make every purchase and most actions
   instant). v1044 made the plot claim optimistic, but ash
   home buy/upgrade/feed/move, guild hall contribute/
   upgrade/train, mail send/claim, world-boss strike/claim
   and house choose/deliver/stage/cancel still applied only
   after the server answered, so every tap sat dead for the
   whole round-trip on a slow gateway. Now the tap IS the
   action everywhere: coins/materials/levels/ownership move
   the same frame, panel and toast answer at once, and one
   direct confirm runs behind it in a silent per-system
   queue. A deterministic refusal rolls the exact snapshot
   back and says so; a transient gateway error retries
   behind the hero for idempotent confirms and never shows
   "in progress" or "server connection slow". Market/echo
   success toast also lands on the tap, not on the reply.
   No extra button; Eron resources untouched by checks. */
(function(){
  const wait1045=ms=>new Promise(r=>setTimeout(r,ms));
  const clone1045=v=>v==null?v:JSON.parse(JSON.stringify(v));
  const transient1045=e=>/504|502|503|429|timeout|timed out|failed to fetch|network|abort|jwt|401|403|unauthorized|session|rate limit/i
    .test(String((e&&e.message)||e||''));
  const notSent1045=e=>!!(e&&(e.notSent1061||
    /session|jwt|\b401\b|\b403\b|\b429\b|unauthorized|rate limit/i
      .test(String(e.message||e||''))));
  const ambiguous1045=e=>transient1045(e)&&!notSent1045(e);
  const tagErr1045=(e,amb)=>{try{e.ambiguous1061=!!amb;
    e.notSent1061=!amb}catch(x){}return e};
  if(typeof window!=='undefined')
    window.__ambiguous1061={notSent:notSent1045,
      ambiguous:ambiguous1045};
  const equal1059=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const enumKey1059=/^(district|plot|type|place|readyAt|startedAt|builtAt|at)$/;
  function rollbackValue1059(cur,before,after,key){
    /* v1059 reverse only this tap's optimistic delta. A
       quantity moves by the exact difference, so earnings or
       spending while the confirm ran behind the hero survive;
       object state three-way merges (still at the optimistic
       value -> restore, changed since -> keep the later
       progress, created by this tap -> remove). */
    if(equal1059(before,after))return clone1045(cur);
    if(equal1059(cur,after))return clone1045(before);
    const num=v=>v==null||typeof v==='number';
    if(!enumKey1059.test(key||'')&&num(before)&&num(after)&&
       typeof cur==='number'&&
       (typeof before==='number'||typeof after==='number'))
      return Math.max(0,cur+(before||0)-(after||0));
    const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
    if(plain(before)&&plain(after)&&plain(cur)){
      const out=clone1045(cur);
      for(const k of new Set([...Object.keys(before),
          ...Object.keys(after)])){
        const v=rollbackValue1059(cur[k],before[k],after[k],k);
        if(v===undefined)delete out[k];else out[k]=v;
      }
      return out;
    }
    if(!before&&plain(after)&&plain(cur))
      return clone1045(before);
    return clone1045(cur);
  }
  if(typeof window!=='undefined')
    window.__rollbackDelta1059=rollbackValue1059;
  function mergeServer1060(cur,after,server,key){
    /* v1060 late success reply: server state is truth for the
       tap itself, local progress since the tap survives.
       Numeric: cur + (server-after). Object: three-way. */
    if(equal1059(cur,server))return clone1045(cur);
    if(equal1059(after,server))return clone1045(cur);
    if(equal1059(cur,after))return clone1045(server);
    const num=v=>v==null||typeof v==='number';
    if(!enumKey1059.test(key||'')&&num(after)&&num(server)&&
       typeof cur==='number'&&
       (typeof after==='number'||typeof server==='number'))
      return Math.max(0,cur+(server||0)-(after||0));
    const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
    if(plain(after)&&plain(server)&&plain(cur)){
      const out=clone1045(cur);
      for(const k of new Set([...Object.keys(after),
          ...Object.keys(server)])){
        const v=mergeServer1060(cur[k],after[k],server[k],k);
        if(v===undefined)delete out[k];else out[k]=v;
      }
      return out;
    }
    return clone1045(cur);
  }
  if(typeof window!=='undefined')
    window.__mergeServer1060=mergeServer1060;
  function snapState1045(){
    return{coins:S.coins,skin:S.skin,pot:S.pot,hp:S.hp,mp:S.mp,
      loot:clone1045(S.loot||{}),mats:clone1045(S.mats||{}),
      ashHome:clone1045(S.ashHome||null),
      guildHall:clone1045(S.guildHall||null),
      plot:clone1045(S.plot||null),
      houseBuild:clone1045(S.houseBuild||null)};
  }
  function snap1045(){return snapState1045()}
  function captureSnap1059(s){
    /* called synchronously when the confirm is queued, after
       this tap's mutation and before any later tap/action */
    if(s&&!s.after1059)s.after1059=snapState1045();
  }
  function restore1045(s){
    const a=s&&s.after1059;
    if(!a){
      S.coins=s.coins;S.skin=s.skin;S.pot=s.pot;S.hp=s.hp;
      S.mp=s.mp;S.loot=s.loot;S.mats=s.mats;
      S.ashHome=s.ashHome;S.guildHall=s.guildHall;
      S.plot=s.plot;S.houseBuild=s.houseBuild;
    }else{
      S.coins=Math.min(999999999,
        rollbackValue1059(S.coins,s.coins,a.coins,'coins'));
      S.skin=rollbackValue1059(S.skin,s.skin,a.skin,'skin');
      S.pot=rollbackValue1059(S.pot,s.pot,a.pot,'pot');
      S.hp=rollbackValue1059(S.hp,s.hp,a.hp,'hp');
      S.mp=rollbackValue1059(S.mp,s.mp,a.mp,'mp');
      S.loot=rollbackValue1059(S.loot,s.loot,a.loot,'loot');
      S.mats=rollbackValue1059(S.mats,s.mats,a.mats,'mats');
      S.ashHome=rollbackValue1059(
        S.ashHome,s.ashHome,a.ashHome,'ashHome');
      S.guildHall=rollbackValue1059(
        S.guildHall,s.guildHall,a.guildHall,'guildHall');
      S.plot=rollbackValue1059(S.plot,s.plot,a.plot,'plot');
      S.houseBuild=rollbackValue1059(
        S.houseBuild,s.houseBuild,a.houseBuild,'houseBuild');
    }
    if(typeof houseSyncLegacy255==='function')
      houseSyncLegacy255();
    if(typeof hud==='function')hud();
    if(typeof save==='function')save();
  }
  async function rpc1045(fn,args){
    let tok=null;
    try{
      const ses=typeof cachedSession1030==='function'?
        cachedSession1030():null;
      tok=ses&&ses.access_token;
    }catch(e){}
    if(!tok&&window.__etranomRefresh1030){
      await Promise.race([
        Promise.resolve(window.__etranomRefresh1030())
          .catch(()=>false),wait1045(700)]);
      try{
        const ses=cachedSession1030();
        tok=ses&&ses.access_token;
      }catch(e){}
    }
    if(!tok)throw tagErr1045(new Error('session token missing'),false);
    const ctl=typeof AbortController!=='undefined'?
      new AbortController():null;
    const t=ctl?setTimeout(()=>ctl.abort(),7000):null;
    try{
      const r=await (typeof fetch1030==='function'?fetch1030:fetch)(SUPABASE_URL+'/rest/v1/rpc/'+fn,{ /* v1099 same-origin proxy first */
        method:'POST',
        headers:{apikey:SUPABASE_PUBLISHABLE_KEY,
          Authorization:'Bearer '+tok,
          'Content-Type':'application/json'},
        body:JSON.stringify(args||{}),
        signal:ctl?ctl.signal:undefined});
      let j=null,bodyErr1054=null;
      try{j=await r.json()}catch(e){bodyErr1054=e}
      if(bodyErr1054&&r.status!==204)
        throw tagErr1045(new Error(
          'timeout: response body incomplete'),true);
      if(!r.ok){const e1061=new Error(
        (j&&(j.message||j.msg))||('HTTP '+r.status));
        throw tagErr1045(e1061,
          ![401,403,429].includes(r.status)&&
          transient1045(e1061))}
      return j;
    }catch(e){
      if(e&&e.ambiguous1061===undefined&&transient1045(e))
        tagErr1045(e,!notSent1045(e));
      throw e;
    }finally{if(t)clearTimeout(t)}
  }
  const queues1045={};
  function queue1045(key,job){
    const prev=queues1045[key]||Promise.resolve();
    const run=prev.then(job,job);
    queues1045[key]=run.catch(()=>{});
    return run;
  }
  /* confirm behind the tap; idempotent confirms retry a
     transient gateway behind the hero, others answer once
     and roll back exactly instead of double-applying */
  function confirm1045(key,fn,args,opts){
    opts=opts||{};
    captureSnap1059(opts.snap1059);
    const uid=typeof accountId502==='function'?
      accountId502():null;
    const journal1062=window.__pending1062;
    const rec1062=opts.record1062?opts.record1062.id:
      (journal1062?journal1062.add({kind:'confirm:'+key,
        key,fn,args,snap:opts.snap1059||null,
        idempotent:!!opts.idempotent,
        meta:opts.meta1062||null,
        state:opts.ambiguousResume1062?'ambiguous':'queued'}).id:null);
    if(opts.record1062&&journal1062)
      journal1062.set(rec1062,{state:
        opts.ambiguousResume1062?'ambiguous':
        (opts.record1062.state||'queued')});
    const set1062=st=>{if(journal1062)
      journal1062.set(rec1062,{state:st})};
    const done1062=()=>{if(journal1062)
      journal1062.remove(rec1062)};
    const pause1062=()=>{if(journal1062)
      journal1062.release(rec1062)};
    return queue1045(key,async()=>{
      let lastErr=null;
      let reconcileFirst1062=!!opts.ambiguousResume1062&&
        !opts.idempotent;
      /* v1060 transient busy gateway never rolls an instant
         tap back: calm retry behind the hero until success,
         deterministic refusal or account change */
      for(let i=0;;i++){
        if(i)await wait1045(Math.min(60000,
          [400,900,2000,4000,8000,15000,30000][i-1]||60000));
        if(uid&&typeof accountCurrent502==='function'&&
           !accountCurrent502(uid)){pause1062();return null}
        try{
          if(reconcileFirst1062){
            /* v1062 reload during a sending/ambiguous tap:
               read-only state decides before any resend */
            reconcileFirst1062=false;
            if(typeof opts.reconcile1061!=='function'){
              if(typeof save==='function')save();
              done1062();
              return{ambiguous1061:true,resumed1062:true};
            }
            let verdict=null;
            for(let k=0;;k++){
              if(k)await wait1045(Math.min(60000,
                900*Math.pow(2,Math.min(k,6))));
              if(uid&&typeof accountCurrent502==='function'&&
                 !accountCurrent502(uid)){
                pause1062();return null}
              try{verdict=await opts.reconcile1061()}
              catch(x){verdict=null}
              if(verdict&&(verdict.state==='applied'||
                 verdict.state==='missing'))break;
            }
            if(verdict.state==='applied'){
              const data=verdict.data||null;
              if(opts.apply&&data)opts.apply(data);
              if(typeof hud==='function')hud();
              if(typeof save==='function')save();
              if(opts.onOk)opts.onOk(data);
              done1062();
              return data;
            }
            set1062('unsent'); /* proven missing: send once */
          }
          const snap=opts.snap1059;
          set1062('sending');
          const data=await rpc1045(fn,args);
          const preApply=snap&&snap.after1059?
            snapState1045():null;
          if(uid&&typeof accountCurrent502==='function'&&
             !accountCurrent502(uid)){pause1062();return null}
          if(opts.apply)opts.apply(data);
          if(preApply){
            const server=snapState1045(),after=snap.after1059;
            S.coins=Math.min(999999999,mergeServer1060(
              preApply.coins,after.coins,server.coins,'coins'));
            S.skin=mergeServer1060(
              preApply.skin,after.skin,server.skin,'skin');
            S.pot=mergeServer1060(
              preApply.pot,after.pot,server.pot,'pot');
            S.hp=mergeServer1060(
              preApply.hp,after.hp,server.hp,'hp');
            S.mp=mergeServer1060(
              preApply.mp,after.mp,server.mp,'mp');
            S.loot=mergeServer1060(
              preApply.loot,after.loot,server.loot,'loot');
            S.mats=mergeServer1060(
              preApply.mats,after.mats,server.mats,'mats');
            S.ashHome=mergeServer1060(preApply.ashHome,
              after.ashHome,server.ashHome,'ashHome');
            S.guildHall=mergeServer1060(preApply.guildHall,
              after.guildHall,server.guildHall,'guildHall');
            S.plot=mergeServer1060(
              preApply.plot,after.plot,server.plot,'plot');
            S.houseBuild=mergeServer1060(preApply.houseBuild,
              after.houseBuild,server.houseBuild,'houseBuild');
            if(typeof hud==='function')hud();
            if(typeof save==='function')save();
          }
          if(opts.onOk)opts.onOk(data);
          done1062();
          return data;
        }catch(e){
          lastErr=e;
          if(!transient1045(e))break;
          if(window.__etranomRefresh1030)
            window.__etranomRefresh1030().catch(()=>{});
          if(!opts.idempotent&&ambiguous1045(e)){
            /* v1061 this tap may already have committed:
               never resend it and never roll it back (either
               could double-spend/refund). Read-only state
               decides: applied -> success, missing -> one
               safe resend, unknown -> calm poll behind hero.
               No reconcile route (mail send): keep the
               optimistic tap, save it, send nothing twice. */
            set1062('ambiguous');
            if(typeof opts.reconcile1061!=='function'){
              if(typeof save==='function')save();
              done1062();
              return{ambiguous1061:true};
            }
            let verdict=null;
            for(let k=0;;k++){
              await wait1045(Math.min(60000,
                900*Math.pow(2,Math.min(k,6))));
              if(uid&&typeof accountCurrent502==='function'&&
                 !accountCurrent502(uid)){
                pause1062();return null}
              try{verdict=await opts.reconcile1061()}
              catch(x){verdict=null}
              if(verdict&&(verdict.state==='applied'||
                 verdict.state==='missing'))break;
            }
            if(verdict.state==='missing'){
              set1062('unsent');continue}
            const data=verdict.data||null;
            if(opts.apply&&data)opts.apply(data);
            if(typeof hud==='function')hud();
            if(typeof save==='function')save();
            if(opts.onOk)opts.onOk(data);
            done1062();
            return data;
          }
          set1062('unsent');
        }
      }
      if(uid&&typeof accountCurrent502==='function'&&
         !accountCurrent502(uid)){pause1062();return null}
      done1062();
      if(opts.rollback)opts.rollback(lastErr);
      return null;
    });
  }
  /* v1062 resume a journaled confirm after reload/close:
     rebuild apply/rollback/reconcile from the record alone;
     the optimistic tap already lives in the saved state, so
     nothing is applied twice locally. */
  function resumeConfirm1062(rec){
    const before=rec.snap||null;
    const amb=['sending','ambiguous'].includes(rec.state);
    const base={snap1059:before,idempotent:!!rec.idempotent,
      record1062:rec,ambiguousResume1062:amb,
      meta1062:rec.meta||null};
    if(rec.key==='ashhome'){
      return confirm1045(rec.key,rec.fn,rec.args,{...base,
        reconcile1061:async()=>{
          const r=await rpc1045(
            'etranom_ash_home_get_v210',{p_buy:false});
          const home=r&&(r.home||r);
          const after=before&&before.after1059&&
            before.after1059.ashHome;
          if(equal1059(home,after))
            return{state:'applied',data:r};
          if(equal1059(home,before&&before.ashHome))
            return{state:'missing'};
          if(before&&!before.ashHome&&home&&home.lv)
            return{state:'applied',data:r};
          return null;
        },
        apply:r=>{if(typeof ashHomeApply==='function')
          ashHomeApply(r);
          if(typeof hud==='function')hud()},
        rollback:()=>{if(before)restore1045(before);
          toast('⚠️ انجام نشد؛ چیزی از تو کم نشد، دوباره بزن.')}});
    }
    if(rec.key==='guildhall'){
      const g=rec.meta||{};
      return confirm1045(rec.key,rec.fn,rec.args,{...base,
        reconcile1061:async()=>{
          const r=await rpc1045(
            'etranom_guild_hall_get_v209',
            {p_leader:g.leaderId,p_name:g.name||'انجمن'});
          const hall=r&&(r.hall||r);
          const after=before&&before.after1059&&
            before.after1059.guildHall;
          if(equal1059(hall,after))
            return{state:'applied',data:r};
          if(equal1059(hall,before&&before.guildHall))
            return{state:'missing'};
          return null;
        },
        apply:r=>{if(typeof guildHallApply==='function')
          guildHallApply(r);
          if(typeof hud==='function')hud()},
        rollback:()=>{if(before)restore1045(before);
          toast('⚠️ انجام نشد؛ چیزی از تو کم نشد، دوباره بزن.')}});
    }
    if(rec.key==='mail'){
      const claim=rec.fn==='etranom_mail_claim_v358';
      return confirm1045(rec.key,rec.fn,rec.args,{...base,
        apply:data=>{
          if(data&&data.state&&typeof mktApply==='function')
            mktApply({state:data.state});
          else if(!claim&&data&&isFinite(data.coins))
            S.coins=Math.max(0,Math.min(999999999,
              Math.floor(data.coins)));
          if(typeof hud==='function')hud();
          if(typeof save==='function')save();
        },
        rollback:()=>{if(before)restore1045(before);
          toast(claim?
            '✉️ نامه گرفته نشد؛ چیزی هدر نرفت، دوباره بزن.':
            '🕊️ نامه نرفت؛ سکه و غنیمتت برگشت، دوباره بزن.')}});
    }
    if(rec.key==='worldboss'){
      const m=rec.meta||{};
      return confirm1045(rec.key,rec.fn,rec.args,{...base,
        reconcile1061:async()=>{
          const r=await rpc1045('etranom_wb_state_v212',
            {p_week:m.week||0});
          if(r&&(r.my_damage||0)>=(m.dmg||1))
            return{state:'applied',data:r};
          if(r&&!(r.my_damage||0))
            return{state:'missing'};
          return null;
        },
        apply:r=>{
          if(r&&r.cooldown&&isFinite(m.hpBefore)){
            S.hp=m.hpBefore;
            if(typeof hud==='function')hud();
            if(typeof save==='function')save();
          }
        },
        rollback:()=>{if(before)restore1045(before);
          else if(isFinite(m.hpBefore))S.hp=m.hpBefore;
          if(typeof hud==='function')hud();
          if(typeof save==='function')save();
          toast('🌋 ضربه ثبت نشد؛ جانت برگشت، دوباره بزن.')}});
    }
    if(window.__pending1062)
      window.__pending1062.remove(rec.id);
    return Promise.resolve(null);
  }
  if(window.__pending1062)
    for(const k of['ashhome','guildhall','mail','worldboss'])
      window.__pending1062.register('confirm:'+k,
        resumeConfirm1062);
  function bagAdd1045(item,qty,sign){
    const n=sign*qty;
    if(item==='skin')S.skin=Math.max(0,(S.skin||0)+n);
    else if(item==='pot')S.pot=Math.max(0,(S.pot||0)+n);
    else if(item.startsWith('named:')){
      S.loot=S.loot||{};S.loot.named=S.loot.named||{};
      const name=item.slice(6);
      S.loot.named[name]=Math.max(0,
        (S.loot.named[name]||0)+n);
      if(!S.loot.named[name])delete S.loot.named[name];
    }else{
      S.loot=S.loot||{};
      S.loot[item]=Math.max(0,(S.loot[item]||0)+n);
    }
  }
  /* v1087 instant success must be possible on the tap,
     beyond market/echo (v1086): ash home and guild halls
     clamped insufficient coins/ember/skin/treasury/items
     with Math.max(0,...), granted the upgrade/feed/move/
     train on screen and toasted success, then rolled back
     when the server refused; mail, world boss and house
     taps likewise toasted success with no live session.
     An impossible tap now answers the real reason the
     same frame, journals/sends nothing and changes no
     coin, item or level. */
  const noSession1087=msg=>{
    if(typeof currentUser!=='undefined'&&currentUser)
      return false;
    if(typeof toast==='function')toast(msg);
    return true};
  /* v1088 exact double tap joins one instant action
     everywhere, not only market/echo (v1086): ash home
     upgrade/feed/move, guild contribute/upgrade/train,
     mail send, world-boss strike and house choose/deliver/
     build applied optimistically on EVERY tap, so a fast
     double tap deducted coins/skin/treasury/materials
     twice, journalled two confirms and could land twice
     on the server. The same tap inside 700ms is one tap:
     silent, no second deduction, journal or send. A real
     repeat after the window still works instantly, so
     feeding/contributing/training again is never blocked
     behind a busy-server confirm. Cancel is exempt: its
     second tap is the confirmation itself. */
  const recentTaps1088=new Map();
  const doubleTap1088=(key,win1088)=>{
    const now=Date.now();
    if(now-(recentTaps1088.get(key)||0)<(win1088===undefined?700:win1088))return true; /* v1374 fresh1374 root: window 0 fell back to 700, deliberate confirm tap swallowed, fresh start felt broken */ /* v1293 fresh confirm deliberate but fast: 300ms guard, not 700 */
    recentTaps1088.set(key,now);
    if(recentTaps1088.size>64)
      for(const [k,t] of recentTaps1088)
        if(now-t>=700)recentTaps1088.delete(k);
    return false};
  const tapKey1088=(fn,args)=>{
    try{return fn+JSON.stringify(args||{})}
    catch(e){return fn}};
  /* v1089 exact double tap once for LOCAL purchases too:
     v1088 joined only the instant-RPC layer, but NPC
     services (smith/armor/enchant/temple/potion/stable/
     settlement), mount pact, forge craft/enchant/repair/
     temper, companion adopt/feed and Ren loot sales apply
     locally on EVERY tap, so a fast double tap paid twice
     and granted twice. sellNamedOne was worse: its button
     index shifts after the first sale, so the second tap
     sold the NEXT named loot. Same tap inside 700ms is
     one silent tap; a real repeat after the window still
     works instantly. Keyed by the real item/service, not
     by a shifting list index. */
  const wrapLocal1089=(name,keyOf)=>{
    if(typeof window==='undefined')return;
    const prev=window[name];
    if(typeof prev!=='function'||prev.__v1089)return;
    const wrapped=function(...args){
      let key=name;
      try{key=name+':'+keyOf(...args)}catch(e){}
      if(doubleTap1088(key))return;
      return prev.apply(this,args)};
    wrapped.__v1089=true;
    window[name]=wrapped};
  wrapLocal1089('svc',(k,price)=>k+':'+(price||''));
  wrapLocal1089('buyMount',k=>k);
  wrapLocal1089('craftItem',i=>i);
  wrapLocal1089('enchantAsh',()=>'');
  wrapLocal1089('enchantNamedLoot',()=>'');
  wrapLocal1089('repairGear',k=>k);
  wrapLocal1089('temperGear',()=>'');
  wrapLocal1089('temperNamedGear',()=>'');
  wrapLocal1089('adoptCompanion',id=>id);
  wrapLocal1089('feedCompanion',()=>'');
  wrapLocal1089('feedCompanionLoot',()=>'');
  wrapLocal1089('sellLoot',()=>'');
  wrapLocal1089('sellNamedLoot',()=>'');
  /* index shifts after a sale, so identity cannot be
     resolved on the second tap: one sale per window */
  wrapLocal1089('sellNamedOne',()=>'');
  /* v1090 exact double tap once for the remaining local
     taps that spend or toggle on EVERY tap: battleAct
     (a fast double attack/potion/skill spent two turns,
     two potions or twice the mana and took two enemy
     hits), drink + region elixir, source/region craft
     (materials paid twice), profession work (vigor paid
     twice), skill-stone break/fuse, banner/gear toggles
     (second tap undid the first) and toggleFriend
     (second tap removed the friend just added). Same
     tap inside 700ms is one silent tap; a real repeat
     after the window still works instantly. */
  wrapLocal1089('battleAct',a=>a);
  wrapLocal1089('drink',()=>'');
  wrapLocal1089('drinkRegionElixir870',r=>r);
  wrapLocal1089('craftSourceItem828',id=>id);
  wrapLocal1089('craftRegionGear868',(r,slot)=>r+':'+slot);
  wrapLocal1089('craftRegionElixir870',r=>r);
  wrapLocal1089('craftRegionBanner871',r=>r);
  wrapLocal1089('raiseRegionBanner871',r=>r);
  wrapLocal1089('equipRegionGear868',id=>id);
  wrapLocal1089('doProfession',k=>k);
  wrapLocal1089('breakStone',()=>'');
  wrapLocal1089('fuseSkills',()=>'');
  wrapLocal1089('toggleFriend',id=>id);
  /* The HUD potion and interact buttons captured the
     ORIGINAL drink/interact references at bind time, so
     wrapping window.drink never reached them: a fast
     double tap on the potion button still drank twice,
     and a double interact at the fountain could roll
     its skin/event reward twice. A document capture
     guard sharing the same tap keys stops the second
     tap before the captured listener runs. */
  if(typeof document!=='undefined'&&
     document.addEventListener&&!document.__v1090){
    document.__v1090=true;
    const hit1101=(e,id)=>{const t=e&&e.target;
      return !!(t&&((t.id===id)||
        (t.closest&&t.closest('#'+id))))};
    /* v1101 live v1100: keyboard E opened the panel at the
       exact spot/label where the on-screen act button did
       nothing at all (no panel, no toast, no canvas fall-
       through, button only took focus). The button node is
       clone-replaced by v894 and its label/width changes
       under the finger, so a click can be lost between
       pointerdown and pointerup. Dispatch on pointerdown
       in capture, like a game button; the shared tap key
       suppresses the trailing click and any double tap. */
    document.addEventListener('pointerdown',e=>{
      /* v1103 root found: wrapLocal1089('interact') below
         guards window.interact with the SAME 'interact:' tap
         key, so the v1090-v1102 capture guard setting that
         key first made the wrapped interact silently return
         on every button tap, while keyboard E (no guard)
         worked. Dispatch must never preset the key: the
         wrapped handler owns it, and pointerdown+click+
         inline onclick together still fire exactly once. */
      if(hit1101(e,'pot')){
        e.stopPropagation();e.preventDefault();
        if(typeof drink==='function')drink()}
      else if(hit1101(e,'act')){
        e.stopPropagation();e.preventDefault();
        if(typeof interact==='function')interact()}
    },true);
    /* v1102 live v1101: button still dead on a normal click
       while E worked, so dispatch in click capture too (a
       synthetic/accessibility click may never send
       pointerdown, and the cloned node's own listener is
       not reached); shared tap key means pointerdown+click
       together still fire exactly once, and stopping the
       click keeps the inline onclick from firing again. */
    document.addEventListener('click',e=>{
      if(hit1101(e,'pot')){
        e.stopPropagation();e.preventDefault();
        if(typeof drink==='function')drink()}
      else if(hit1101(e,'act')){
        e.stopPropagation();e.preventDefault();
        if(typeof interact==='function')interact()}
    },true)}
  /* v1091 exact double tap once for the remaining
     one-shot choices, claims, quests, social actions
     and settings: a fast second tap overwrote the
     instant success toast with 'already active / not
     ready / already claimed', consumed the NEXT pending
     blessing/boon/relic or story choice, explored the
     source ruins twice, sent a guild/party invite
     twice, mounted the next trophy / claimed the next
     mail / accepted the next echo challenge through a
     shifted list index, or undid a sound/music/style
     toggle and cycled zoom twice. One choice per
     window where the identity itself can shift or the
     next pending choice would be consumed; keyed by
     the real quest/claim/person elsewhere. A real
     repeat after the window still works instantly. */
  wrapLocal1089('acceptQuest',id=>id);
  wrapLocal1089('turnQuest',id=>id);
  wrapLocal1089('acceptGuestErrand729',id=>id);
  wrapLocal1089('turnGuestErrand729',id=>id);
  wrapLocal1089('acceptOutsideErrand899',d=>d);
  wrapLocal1089('turnOutsideErrand899',d=>d);
  wrapLocal1089('acceptRegionChain867',r=>r);
  wrapLocal1089('turnRegionChain867',r=>r);
  wrapLocal1089('acceptSourceQuest830',()=>'');
  wrapLocal1089('turnSourceQuest830',()=>'');
  wrapLocal1089('claimAch',id=>id);
  wrapLocal1089('claimMission',(k,w)=>k+':'+(w?1:0));
  wrapLocal1089('claimDeepEvent869',()=>'');
  /* list index shifts after the first tap: one per window */
  wrapLocal1089('claimMailIdx',()=>'');
  wrapLocal1089('echoAcceptIdx',()=>'');
  wrapLocal1089('echoDeclineIdx',()=>'');
  wrapLocal1089('echoCancelIdx',()=>'');
  wrapLocal1089('mountAshHomeTrophy',()=>'');
  wrapLocal1089('towerPick',()=>'');
  /* one pending choice per window, never the next one */
  wrapLocal1089('chooseBossOath887',()=>'');
  wrapLocal1089('chooseCompanionPath888',()=>'');
  wrapLocal1089('chooseDungeonBlessing884',()=>'');
  wrapLocal1089('chooseMountTraining889',()=>'');
  wrapLocal1089('chooseOutsideGarden901',()=>'');
  wrapLocal1089('chooseProfessionPath890',()=>'');
  wrapLocal1089('chooseRuinBoon886',()=>'');
  wrapLocal1089('chooseTowerRelic885',()=>'');
  wrapLocal1089('storyChoose',i=>i);
  wrapLocal1089('pickSpec',()=>'');
  wrapLocal1089('towerChangeJob',()=>'');
  wrapLocal1089('createGuild',()=>'');
  wrapLocal1089('inviteGrp',(k,id)=>k+':'+id);
  wrapLocal1089('acceptGrp',k=>k);
  wrapLocal1089('declineGrp',k=>k);
  wrapLocal1089('kickGrp',(k,id)=>k+':'+id);
  wrapLocal1089('leaveGrp',k=>k);
  wrapLocal1089('deepStart',r=>r);
  wrapLocal1089('deepWave',()=>'');
  wrapLocal1089('deepAbandon',()=>'');
  wrapLocal1089('deepHidden',()=>'');
  wrapLocal1089('sourceDungeonStart830',id=>id);
  wrapLocal1089('sourceDungeonWave830',()=>'');
  wrapLocal1089('sourceDungeonAbandon830',()=>'');
  wrapLocal1089('sourceRuins830',()=>'');
  wrapLocal1089('sourceTower830',()=>'');
  wrapLocal1089('mirrorFight',()=>'');
  wrapLocal1089('towerFight',()=>'');
  wrapLocal1089('startTraining',()=>'');
  wrapLocal1089('trainEchoSoldiers',n=>n);
  wrapLocal1089('guildHallDefense',()=>'');
  wrapLocal1089('gardenAshHome',()=>'');
  wrapLocal1089('restAshHome',()=>'');
  wrapLocal1089('equipMount',k=>k);
  wrapLocal1089('equipSourceItem828',id=>id);
  wrapLocal1089('upgradeHouse',()=>'');
  wrapLocal1089('renameCompanion',()=>'');
  wrapLocal1089('setDifficulty',k=>k);
  wrapLocal1089('toggleHeroStyle',()=>'');
  wrapLocal1089('toggleSound',()=>'');
  wrapLocal1089('toggleAudioMusic',()=>'');
  wrapLocal1089('toggleAudioSfx',()=>'');
  wrapLocal1089('setAudioVolume',d=>d);
  wrapLocal1089('audioPreview',()=>'');
  wrapLocal1089('cycleZoom',()=>'');
  /* keyboard / fresh-button interact resolves window
     at call time and shares the HUD capture key */
  wrapLocal1089('interact',()=>'');
  wrapLocal1089('enterBossRoom',(r,zi,kind)=>r+':'+zi+':'+kind);
  wrapLocal1089('enterOwnHouse894',()=>'');
  /* v1092 a fast double tap must never blow through a
     dangerous confirmation: resetSave opens the first
     fresh-start panel and the second tap of the same
     double tap could land on the next step's button,
     then on the delete button itself, deleting the hero
     on what was meant as one tap. The same applied to
     the admin grant/ban confirm panels. Each step of a
     confirmation flow now shares one tap key, so the
     next step only answers a deliberate tap after the
     700ms window; the double confirmation itself is
     kept. Remaining exact taps joined too: sendChat
     (second tap toasted empty/wait over the sent
     message), echoLogIdx (shifted index opened the next
     duel's log), mktDiag (two server diag reads) and
     pickClass (exact re-pick re-rendered, a different
     class still answers at once). */
  const wrapShared1092=(name,shared)=>{
    if(typeof window==='undefined')return;
    const prev=window[name];
    if(typeof prev!=='function'||prev.__v1092)return;
    const wrapped=function(...args){
      if(doubleTap1088(shared,shared.startsWith('freshStart')?250:700 /* auth1370 double confirm instant, deliberate buttons kept */)){if(shared.startsWith('freshStart')&&typeof toast==='function')toast('تأیید دوم را آگاهانه بزن تا حذف اشتباهی نشود.');return} /* v1267 silent tap ignore felt like broken fresh start */
      return prev.apply(this,args)};
    wrapped.__v1092=true;
    window[name]=wrapped};
  wrapShared1092('resetSave','freshStartConfirm1092:');
  wrapShared1092('resetSaveStep2','freshStartConfirm1092:');
  wrapShared1092('doResetSave','freshStartConfirm1092:');
  wrapShared1092('adminConfirmGrant','adminGrantConfirm1092:');
  wrapShared1092('adminGrantPending','adminGrantConfirm1092:');
  wrapShared1092('adminConfirmBan','adminBanConfirm1092:');
  wrapShared1092('adminBanPending','adminBanConfirm1092:');
  wrapLocal1089('sendChat',()=>'');
  /* list index shifts: one echo log per window */
  wrapLocal1089('echoLogIdx',()=>'');
  wrapLocal1089('mktDiag',()=>'');
  wrapLocal1089('pickClass',id=>id);
  /* v1095 shifted-row / next-cheapest double tap: ash-home
     storage rows are index buttons and the panel re-renders
     instantly after a move, so the second half of one fast
     double tap landed on the NEXT row and moved a different
     item (the ashHomeAct key differed, so v1088 let it
     through). One storage move per window, whatever the
     item, quantity or direction; a deliberate move after
     the window still works instantly. Same shape for the
     cheapest-named-loot buttons: feedAshHomeNamed and
     contributeGuildNamed burn the cheapest named loot, so
     a double tap burned the next-cheapest too. One per
     window each, repeat after the window instant. */
  wrapShared1092('moveAshHome','ashHomeMove1095:');
  wrapLocal1089('feedAshHomeNamed',()=>'');
  wrapLocal1089('contributeGuildNamed',()=>'');
  /* v1096 house-flow blow-through: every step of buying
     and building re-renders the panel instantly in the
     same place, so the second half of one fast double
     tap landed on the NEXT step's button: claim opened
     the carpenter and the same double tap chose (and
     paid for) a house, choose opened the build panel
     and it delivered materials, deliver opened it and
     it started the stage, build opened it and it armed
     cancel. Each step had its own tap key, so v1088
     let the blow-through pass. The whole flow now
     shares one tap key: one step per 700ms window, a
     deliberate next tap after the window still works
     instantly. claimPlot is wrapped here; choose checks
     the exposed guard in its outermost wrapper (its
     level/locked answers must not overwrite the claim
     success toast either); deliver/build/cancel check
     it at the top of their definitions below. */
  if(typeof window!=='undefined')
    window.__houseFlow1096=
      ()=>doubleTap1088('houseFlow1096:');
  wrapLocal1089('claimPlot',(d,p)=>d+':'+p); /* v1145 own key: a buy tap right after another house-flow tap was silently eaten and the purchase never registered */
  const owned1087=item=>{
    if(typeof S==='undefined'||!item)return 0;
    if(item==='skin')return S.skin||0;
    if(item==='pot')return S.pot||0;
    if(String(item).startsWith('named:'))
      return (S.loot&&S.loot.named&&
        S.loot.named[String(item).slice(6)])||0;
    return (S.loot&&S.loot[item])||0};
  /* ---- ash home: buy/upgrade/feed/move/rest instant ---- */
  if(typeof ashHomeAct==='function'&&
     typeof ashHomeApply==='function'){
    ashHomeAct=function(fn,args,okMsg){
      if(noSession1087(
        'برای خانهٔ خاکستر باید آنلاین و وارد حساب باشی.'))
        return Promise.resolve(null);
      const h=S.ashHome;
      if(fn==='etranom_ash_home_get_v210'&&args&&args.p_buy){
        if(h)return toast('خانه خاکستر را همین حالا داری.');
        if((S.coins||0)<500)
          return toast('سکه‌ات برای بنیان خانهٔ خاکستر کافی نیست؛ 🪙 ۵۰۰ لازم است.');
      }else if(fn!=='etranom_ash_home_get_v210'&&!h){
        return toast('اول خانهٔ خاکستر را بنیان بگذار.');
      }else if(fn==='etranom_ash_home_upgrade_v210'&&h){
        if((h.lv||1)>=10)
          return toast('خانه خاکستر به بالاترین سطح رسیده است.');
        if((S.coins||0)<300*h.lv*h.lv)
          return toast('سکه‌ات برای ارتقای خانه کافی نیست؛ 🪙 '+fa(300*h.lv*h.lv)+' لازم است.');
        if((h.ember||0)<10*h.lv)
          return toast('اخگر آتشدان برای ارتقا کافی نیست؛ '+fa(10*h.lv)+' اخگر لازم است.');
      }else if(fn==='etranom_ash_home_feed_v210'&&h){
        if((S.skin||0)<5)
          return toast('ماه‌سرا کافی نداری.');
      }else if((fn==='etranom_ash_home_named_v357'||
          fn==='etranom_ash_home_trophy_v359')&&h){
        if(owned1087(args&&args.p_item)<1)
          return toast('این غنیمت نام‌دار در کیفت نیست.');
      }else if(fn==='etranom_ash_home_move_v210'&&h){
        const qty1087=Math.max(1,Math.min(10,
          Math.floor(args.p_qty)||1));
        if(args.p_deposit&&owned1087(args.p_item)<qty1087)
          return toast('این تعداد کالا در کیفت نداری.');
        if(args.p_deposit&&h.capacity!=null&&
           (h.used||0)+qty1087>h.capacity)
          return toast('انبار روح جا برای این تعداد ندارد.');
        if(!args.p_deposit&&
           ((h.storage||{})[args.p_item]||0)<qty1087)
          return toast('این تعداد کالا در انبار روح نیست.');
      }
      if(doubleTap1088('ashhome:'+tapKey1088(fn,args)))
        return Promise.resolve(null); /* v1088 */
      const tok=typeof panelToken486==='function'?
        panelToken486('ashhome'):null;
      const before=snap1045();
      let instantMsg=true;
      if(fn==='etranom_ash_home_get_v210'&&args&&args.p_buy){
        S.coins=Math.max(0,(S.coins||0)-500);
        S.ashHome={lv:1,ember:20,used:0,capacity:20,
          storage:{},trophies:{}};
      }else if(fn==='etranom_ash_home_upgrade_v210'&&h){
        S.coins=Math.max(0,(S.coins||0)-300*h.lv*h.lv);
        h.ember=Math.max(0,(h.ember||0)-10*h.lv);h.lv++;
      }else if(fn==='etranom_ash_home_feed_v210'&&h){
        S.skin=Math.max(0,(S.skin||0)-5);
        h.ember=Math.min(1000000,(h.ember||0)+20);
      }else if(fn==='etranom_ash_home_named_v357'&&h){
        bagAdd1045(args.p_item,1,-1);
        h.ember=Math.min(1000000,(h.ember||0)+30);
      }else if(fn==='etranom_ash_home_trophy_v359'&&h){
        bagAdd1045(args.p_item,1,-1);
        h.trophies=h.trophies||{};
        h.trophies[String(args.p_item).slice(6)]=1;
        h.capacity=(h.capacity||0)+2;
      }else if(fn==='etranom_ash_home_move_v210'&&h){
        const qty=Math.max(1,Math.min(10,
          Math.floor(args.p_qty)||1));
        h.storage=h.storage||{};
        if(args.p_deposit){
          bagAdd1045(args.p_item,qty,-1);
          h.storage[args.p_item]=
            (h.storage[args.p_item]||0)+qty;
          h.used=(h.used||0)+qty;
        }else{
          bagAdd1045(args.p_item,qty,1);
          h.storage[args.p_item]=Math.max(0,
            (h.storage[args.p_item]||0)-qty);
          if(!h.storage[args.p_item])
            delete h.storage[args.p_item];
          h.used=Math.max(0,(h.used||0)-qty);
        }
      }else if(fn==='etranom_ash_home_rest_v210'){
        if(typeof maxHp==='function')S.hp=maxHp();
        if(typeof maxMp==='function')S.mp=maxMp();
      }else instantMsg=false; /* garden yield lands on reply */
      if(typeof hud==='function')hud();
      if(typeof save==='function')save();
      if(okMsg&&instantMsg)
        toast(typeof okMsg==='function'?okMsg(null):okMsg);
      if(tok&&typeof panelCurrent486==='function'&&
         panelCurrent486(tok)&&
         typeof renderAshHome==='function')
        renderAshHome(S.ashHome);
      return confirm1045('ashhome',fn,args,{snap1059:before,
        reconcile1061:async()=>{
          const r=await rpc1045(
            'etranom_ash_home_get_v210',{p_buy:false});
          const home=r&&(r.home||r);
          const after=before.after1059&&before.after1059.ashHome;
          if(equal1059(home,after))return{state:'applied',data:r};
          if(equal1059(home,before.ashHome))
            return{state:'missing'};
          if(!before.ashHome&&home&&home.lv)
            return{state:'applied',data:r};
          return null;
        },
        apply:r=>{ashHomeApply(r);
          if(typeof hud==='function')hud()},
        onOk:r=>{
          if(okMsg&&!instantMsg)
            toast(typeof okMsg==='function'?okMsg(r):okMsg);
          if(tok&&typeof panelCurrent486==='function'&&
             panelCurrent486(tok)&&
             typeof renderAshHome==='function')
            renderAshHome(S.ashHome);
        },
        rollback:e=>{
          restore1045(before);
          toast('⚠️ انجام نشد؛ چیزی از تو کم نشد، دوباره بزن.');
          if(tok&&typeof panelCurrent486==='function'&&
             panelCurrent486(tok)&&
             typeof renderAshHome==='function')
            renderAshHome(S.ashHome);
        }});
    };
  }
  /* ---- guild halls: contribute/upgrade/train instant ---- */
  if(typeof guildHallAct==='function'&&
     typeof guildHallApply==='function'){
    guildHallAct=function(fn,args,okMsg){
      const g=typeof myGuild==='function'?myGuild():null;
      if(!g)return toast('عضو انجمن نیستی؛ تالار خاکستر انجمن می‌خواهد.');
      if(noSession1087(
        'برای تالارهای انجمن باید آنلاین و وارد حساب باشی.'))
        return Promise.resolve(null);
      const h=S.guildHall;
      if(h&&fn==='etranom_guild_hall_contribute_v209'){
        if((S.coins||0)<(args.p_coins||0))
          return toast('سکه کافی نداری.');
        if((S.skin||0)<(args.p_skin||0))
          return toast('ماه‌سرا کافی نداری.');
      }else if(h&&fn==='etranom_guild_hall_named_v357'){
        if(owned1087(args&&args.p_item)<1)
          return toast('این غنیمت نام‌دار در کیفت نیست.');
      }else if(h&&(fn==='etranom_guild_hall_upgrade_v209'||
          fn==='etranom_guild_hall_train_v209')){
        if(g.leaderId&&currentUser&&
           g.leaderId!==currentUser.id)
          return toast('ارتقا و ساخت سرباز با رهبر انجمن است.');
        if(fn==='etranom_guild_hall_upgrade_v209'){
          const lv1087=h[args.p_hall]||0;
          if(lv1087>=10)
            return toast('این تالار به بالاترین سطح رسیده است.');
          if((h.treasuryCoins||0)<150*(lv1087+1)*(lv1087+1)||
             (h.treasurySkin||0)<3*(lv1087+1))
            return toast('خزانهٔ انجمن برای ارتقای این تالار کافی نیست.');
        }else{
          const n1087=Math.max(1,Math.floor(args.p_count)||1);
          if((h.treasuryCoins||0)<40*n1087||
             (h.treasurySkin||0)<n1087)
            return toast('خزانهٔ انجمن برای ساخت سرباز کافی نیست.');
        }
      }
      if(doubleTap1088('guildhall:'+tapKey1088(fn,args)))
        return Promise.resolve(null); /* v1088 */
      const tok=typeof panelToken486==='function'?
        panelToken486('guildhalls'):null;
      const before=snap1045();
      let instantMsg=true;
      if(h&&fn==='etranom_guild_hall_contribute_v209'){
        S.coins=Math.max(0,(S.coins||0)-(args.p_coins||0));
        S.skin=Math.max(0,(S.skin||0)-(args.p_skin||0));
        h.treasuryCoins=(h.treasuryCoins||0)+(args.p_coins||0);
        h.treasurySkin=(h.treasurySkin||0)+(args.p_skin||0);
        h.soulLink=Math.min(1000000,(h.soulLink||0)+10);
      }else if(h&&fn==='etranom_guild_hall_named_v357'){
        bagAdd1045(args.p_item,1,-1);
        h.soulLink=Math.min(1000000,(h.soulLink||0)+15);
      }else if(h&&fn==='etranom_guild_hall_upgrade_v209'){
        const lv=h[args.p_hall]||0;
        h.treasuryCoins=Math.max(0,
          (h.treasuryCoins||0)-150*(lv+1)*(lv+1));
        h.treasurySkin=Math.max(0,
          (h.treasurySkin||0)-3*(lv+1));
        h[args.p_hall]=lv+1;
      }else if(h&&fn==='etranom_guild_hall_train_v209'){
        const n=Math.max(1,Math.floor(args.p_count)||1);
        h.treasuryCoins=Math.max(0,(h.treasuryCoins||0)-40*n);
        h.treasurySkin=Math.max(0,(h.treasurySkin||0)-n);
        h.soldiers=(h.soldiers||0)+n;
      }else instantMsg=false; /* defense outcome on reply */
      if(typeof hud==='function')hud();
      if(typeof save==='function')save();
      if(okMsg&&instantMsg)
        toast(typeof okMsg==='function'?okMsg(null):okMsg);
      if(tok&&typeof panelCurrent486==='function'&&
         panelCurrent486(tok)&&
         typeof renderGuildHalls==='function')
        renderGuildHalls(g,S.guildHall);
      return confirm1045('guildhall',fn,args,{snap1059:before,
        meta1062:{leaderId:g.leaderId,name:g.name||'انجمن'},
        reconcile1061:async()=>{
          const r=await rpc1045(
            'etranom_guild_hall_get_v209',
            {p_leader:g.leaderId,p_name:g.name||'انجمن'});
          const hall=r&&(r.hall||r);
          const after=before.after1059&&before.after1059.guildHall;
          if(equal1059(hall,after))return{state:'applied',data:r};
          if(equal1059(hall,before.guildHall))
            return{state:'missing'};
          return null;
        },
        apply:r=>{guildHallApply(r);
          if(typeof hud==='function')hud()},
        onOk:r=>{
          if(okMsg&&!instantMsg)
            toast(typeof okMsg==='function'?okMsg(r):okMsg);
          if(tok&&typeof panelCurrent486==='function'&&
             panelCurrent486(tok)&&
             typeof renderGuildHalls==='function')
            renderGuildHalls(g,S.guildHall);
        },
        rollback:()=>{
          restore1045(before);
          toast('⚠️ انجام نشد؛ چیزی از تو کم نشد، دوباره بزن.');
          if(tok&&typeof panelCurrent486==='function'&&
             panelCurrent486(tok)&&
             typeof renderGuildHalls==='function')
            renderGuildHalls(g,S.guildHall);
        }});
    };
  }
  /* ---- mail: send and claim instant ---- */
  if(typeof sendMail==='function'){
    sendMail=function(){
      if(noSession1087(
        'برای نامه باید آنلاین و وارد حساب باشی.'))
        return Promise.resolve();
      const hero=(($('mailHero')||{}).value||'').trim();
      const body=(($('mailText')||{}).value||'').trim();
      const coins=Math.max(0,Math.min(999999999,
        parseInt(($('mailCoins')||{}).value,10)||0));
      const namedIdx=parseInt(($('mailNamed')||{}).value,10);
      const namedName=namedIdx>=0?
        (window.__mailNamedKeys||[])[namedIdx]:null;
      const namedQty=namedName?Math.max(1,Math.min(99,
        parseInt(($('mailNamedQty')||{}).value,10)||1)):0;
      if(hero.length<2||hero.length>20||!body||
         body.length>240)
        return toast('نام گیرنده و متن نامه را درست بنویس.');
      if(typeof profileName!=='undefined'&&
         hero===profileName)
        return toast('به خودت نامه نمی‌فرستی؛ سکه و غنیمت نزد پیک گیر نمی‌کند.');
      if(coins>S.coins)
        return toast('سکه همراه نامه از سکه‌هایت بیشتر است.');
      if(namedName&&(((S.loot&&S.loot.named&&
         S.loot.named[namedName])||0)<namedQty))
        return toast('🎁 از «'+namedName+'» این‌قدر در کوله نداری.');
      if(doubleTap1088('mail:'+hero+'|'+body+'|'+coins+
          '|'+(namedName||'')+'|'+namedQty))
        return Promise.resolve(); /* v1088 */
      const before=snap1045();
      S.coins-=coins;
      if(namedName)bagAdd1045('named:'+namedName,namedQty,-1);
      if($('mailText'))$('mailText').value='';
      if($('mailCoins'))$('mailCoins').value='0';
      if(typeof hud==='function')hud();
      if(typeof save==='function')save();
      toast('🕊️ پیک خاکستر نامه را برد'+(namedName?
        '؛ 🎁 «'+namedName+'» × '+fa(namedQty)+
        ' نزد پیک امانت شد.':'.'));
      confirm1045('mail','etranom_mail_send_v358',
        {p_hero_name:hero,p_body:body,p_coins:coins,
         p_item:namedName?'named:'+namedName:null,
         p_qty:namedQty},{snap1059:before,
        apply:data=>{
          if(data&&data.state&&typeof mktApply==='function')
            mktApply({state:data.state});
          else if(data&&isFinite(data.coins))
            S.coins=Math.max(0,Math.min(999999999,
              Math.floor(data.coins)));
          if(typeof hud==='function')hud();
          if(typeof save==='function')save();
        },
        rollback:()=>{
          restore1045(before);
          toast('🕊️ نامه نرفت؛ سکه و غنیمتت برگشت، دوباره بزن.');
        }});
      return Promise.resolve();
    };
  }
  const mailClaimed1045=new Set();
  if(typeof claimMail==='function'){
    claimMail=function(id){
      if(noSession1087(
        'برای نامه باید آنلاین و وارد حساب باشی.'))
        return Promise.resolve();
      if(mailClaimed1045.has(id))return Promise.resolve();
      const row=(window.__mailRows||[])
        .find(r=>r&&r.id===id);
      if(!row||row.claimed)
        return toast('این نامه دیگر در صندوق نیست.');
      const rowCoins=Math.max(0,Math.min(999999999,
        Math.floor(row.coins)||0));
      const rowName=row.item_key?
        String(row.item_key).replace(/^named:/,'')
          .slice(0,80):null;
      const rowQty=rowName?Math.max(1,Math.min(99,
        Math.floor(row.item_qty)||1)):0;
      if(rowCoins>999999999-(S.coins||0))
        return toast('سکه‌ات جا برای سکه همراه نامه ندارد؛ نامه گرفته نمی‌شود تا هدر نرود.');
      const before=snap1045();
      mailClaimed1045.add(id);
      row.claimed=true;
      S.coins=Math.min(999999999,(S.coins||0)+rowCoins);
      if(rowName)bagAdd1045('named:'+rowName,rowQty,1);
      if(typeof hud==='function')hud();
      if(typeof save==='function')save();
      toast('✉️ نامه گرفته شد'+(rowCoins?
        '؛ 🪙 +'+fa(rowCoins):'')+(rowName?
        '؛ 🎁 «'+rowName+'» × '+fa(rowQty)+
        ' وارد کوله شد.':'.'));
      confirm1045('mail','etranom_mail_claim_v358',
        {p_mail_id:id},{snap1059:before,idempotent:true,
        apply:data=>{
          if(data&&data.state&&typeof mktApply==='function')
            mktApply({state:data.state});
          if(typeof hud==='function')hud();
          if(typeof save==='function')save();
        },
        rollback:()=>{
          mailClaimed1045.delete(id);
          row.claimed=false;
          restore1045(before);
          toast('✉️ نامه گرفته نشد؛ چیزی هدر نرفت، دوباره بزن.');
        }});
      return Promise.resolve();
    };
  }
  /* ---- world boss: strike instant, claim queued ---- */
  if(typeof wbStrike==='function'){
    wbStrike=function(){
      if(noSession1087(
        'برای باس جهانی باید آنلاین و وارد حساب باشی.'))
        return Promise.resolve();
      if(doubleTap1088('worldboss:strike'))
        return Promise.resolve(); /* v1088 */
      const he=typeof heroStats==='function'?heroStats():null;
      const dmg=he?Math.max(1,Math.round(
        (he.derived.physAtk+he.derived.magAtk)*
        (0.8+Math.random()*0.6))):1;
      const hpBefore=S.hp;
      const before=snap1045();
      if(typeof maxHp==='function')
        S.hp=Math.max(1,S.hp-Math.round(maxHp()*0.04));
      if(typeof hud==='function')hud();
      if(typeof save==='function')save();
      if(typeof beep==='function')beep(520);
      toast('🌋 '+fa(dmg)+' آسیب به تایتان زدی.');
      confirm1045('worldboss','etranom_wb_strike_v212',
        {p_week:typeof wbWeek==='function'?wbWeek():0,
         p_damage:dmg,p_name:profileName},
        {snap1059:before,
        meta1062:{dmg,hpBefore,
          week:typeof wbWeek==='function'?wbWeek():0},
        reconcile1061:async()=>{
          const r=await rpc1045('etranom_wb_state_v212',
            {p_week:typeof wbWeek==='function'?wbWeek():0});
          if(r&&(r.my_damage||0)>=dmg)
            return{state:'applied',data:r};
          if(r&&!(r.my_damage||0))return{state:'missing'};
          return null;
        },
        apply:r=>{
          if(r&&r.cooldown){
            S.hp=hpBefore;
            if(typeof hud==='function')hud();
            if(typeof save==='function')save();
            toast('⏳ تایتان دارد تکان می‌خورد؛ چند ثانیه صبر کن.');
          }
        },
        rollback:()=>{
          S.hp=hpBefore;
          if(typeof hud==='function')hud();
          if(typeof save==='function')save();
          toast('🌋 ضربه ثبت نشد؛ جانت برگشت، دوباره بزن.');
        }});
      return Promise.resolve();
    };
  }
  const wbClaimed1045=new Set();
  if(typeof wbClaim==='function'){
    const prevWbClaim1045=wbClaim;
    wbClaim=function(week){
      if(noSession1087(
        'برای باس جهانی باید آنلاین و وارد حساب باشی.'))
        return Promise.resolve();
      const key=week==null?
        (typeof wbWeek==='function'?wbWeek():0):week;
      if(typeof wbWeek==='function'&&
         key!==wbWeek()&&key!==wbWeek()-1)
        return toast('سهم این هفته قابل گرفتن نیست.');
      if(S.lv>=100&&(S.xp||0)>=1000000&&
         (S.coins||0)>=999999999&&
         (((S.loot&&S.loot.shard)||0)>=999999))
        return toast('تجربه و سکه و تکه روحت کامل‌اند؛ سهم باس جهانی گرفته نمی‌شود تا هدر نرود.');
      if(wbClaimed1045.has(key))return Promise.resolve();
      wbClaimed1045.add(key);
      toast('🎁 سهمت از تایتان گرفته شد.');
      return Promise.resolve(prevWbClaim1045(week))
        .catch(()=>{wbClaimed1045.delete(key)});
    };
    if(typeof wbClaimPrev==='function')
      wbClaimPrev=function(){
        return wbClaim((typeof wbWeek==='function'?
          wbWeek():0)-1)};
  }
  /* ---- house: choose/deliver/stage/cancel instant ---- */
  const stageSec1045=(type,stage)=>Math.round(
    [60,120,180,300,420][stage-1]*
    (1+(Math.max(1,type)-1)*.25));
  async function reconcileHouse1061(before){
    /* v1061 read-only authoritative house state: applied if
       server build matches the optimistic tap, missing if it
       still matches the pre-tap build, else unknown */
    try{
      const r=await rpc1045('etranom_house_state_v963',{});
      const b=r&&r.build,del=(r&&r.delivered)||{};
      const cur=S.houseBuild,pre=before&&before.houseBuild;
      const same=(x,y)=>!!x&&!!y&&
        (x.type||x.house_type)===(y.type||y.house_type)&&
        (x.stage||0)===(y.stage||0)&&
        !!x.complete===!!y.complete;
      if(b&&cur&&same(b,cur)){
        const want=cur.delivered||{};
        const keys=new Set([...Object.keys(want),
          ...Object.keys(del)]);
        let delOk=true;
        for(const k of keys)
          if((del[k]||0)<(want[k]||0))delOk=false;
        if(delOk)return'applied';
      }
      if(!b&&!cur)return'applied';
      if((!b&&pre&&!pre.type)||(b&&pre&&same(b,pre)))
        return'missing';
      if(!b&&cur&&cur.type)return'missing';
      return null;
    }catch(e){return null}
  }
  function houseConfirm1045(fn,args,before,errMsg,rec1062){
    captureSnap1059(before);
    const journal1062=window.__pending1062;
    const id1062=rec1062?rec1062.id:
      (journal1062?journal1062.add({kind:'house',fn,args,
        snap:before,errMsg:errMsg||null}).id:null);
    const set1062=st=>{if(journal1062)
      journal1062.set(id1062,{state:st})};
    const done1062=()=>{if(journal1062)
      journal1062.remove(id1062)};
    const pause1062=()=>{if(journal1062)
      journal1062.release(id1062)};
    return queue1045('house',async()=>{
      let r=null;
      if(rec1062&&['sending','ambiguous']
          .includes(rec1062.state)){
        /* v1062 reload during carpenter/stage confirm:
           read-only house state decides before any resend */
        for(let k=0;;k++){
          const verdict=await reconcileHouse1061(before);
          if(verdict==='applied'){
            done1062();return{ok:true,data:null,
              resumed1062:true}}
          if(verdict==='missing'){set1062('unsent');break}
          await wait1045(Math.min(60000,
            1000*Math.pow(2,Math.min(k,6))));
        }
      }
      for(let i1060=0;;i1060++){
        set1062('sending');
        r=typeof houseRpc255==='function'?
          await houseRpc255(fn,args):{ok:false,missing:true};
        if(r&&r.ambiguous1061){
          /* v1061 carpenter choice/stage may have committed:
             read-only house state decides, never resend blind */
          set1062('ambiguous');
          const verdict=await reconcileHouse1061(before);
          if(verdict==='applied'){r={ok:true,data:null};break}
          if(verdict==='missing'){set1062('unsent');continue}
          await wait1045(Math.min(60000,
            1000*Math.pow(2,Math.min(i1060,6))));
          r={ok:false,missing:false,offline:true,
            ambiguous1061:true};
          continue;
        }
        if(!(r&&r.offline&&!r.missing))break;
        set1062('unsent');
        await wait1045(Math.min(60000,
          1000*Math.pow(2,Math.min(i1060,6))));
        if(before&&before.plot&&
           (!S.plot||S.plot.district!==before.plot.district||
            S.plot.plot!==before.plot.plot)){
          done1062();return r}
      }
      if(r&&r.stale){pause1062();return r}
      if(r&&!r.ok&&!r.missing&&!r.offline){
        /* v1058 the plot claim itself rolled back while this
           choice waited behind it: the claim rollback already
           refunded and answered, so restoring the pre-choose
           snapshot would resurrect the rejected plot/plan */
        done1062();
        if(before&&before.plot&&
           (!S.plot||S.plot.district!==before.plot.district||
            S.plot.plot!==before.plot.plot))
          return r;
        restore1045(before);
        toast(errMsg||
          'سرور ساخت خانه را تأیید نکرد؛ چیزی از تو کم نشد.');
        const m=typeof myPlot==='function'?myPlot():null;
        if(m&&typeof showHouseBuild253==='function')
          showHouseBuild253(m.district,m.plot);
        return r;
      }
      done1062();
      return r;
    });
  }
  async function remainingDeliver1062(before,moves){
    /* v1062 read-only delivered amounts: only the materials
       the server has not recorded are sent again, so an
       ambiguous deliver never delivers twice */
    try{
      const r=await rpc1045('etranom_house_state_v963',{});
      if(!r)return null;
      const del=r.delivered||{};
      const pre=(before&&before.houseBuild&&
        before.houseBuild.delivered)||{};
      const out=[];
      for(const mv of moves){
        const want=(pre[mv.key]||0)+mv.take;
        const have=del[mv.key]||0;
        if(have<want)out.push({key:mv.key,
          take:want-have});
      }
      return out;
    }catch(e){return null}
  }
  function deliverConfirm1062(d,p,moves,stage,full,place,
      readyAt,before,rec1062){
    captureSnap1059(before);
    const journal1062=window.__pending1062;
    const id1062=rec1062?rec1062.id:
      (journal1062?journal1062.add({kind:'house-deliver',
        d,p,moves,stage,full:!!full,place,readyAt,
        snap:before}).id:null);
    const set1062=st=>{if(journal1062)
      journal1062.set(id1062,{state:st})};
    const done1062=()=>{if(journal1062)
      journal1062.remove(id1062)};
    const pause1062=()=>{if(journal1062)
      journal1062.release(id1062)};
    return queue1045('house',async()=>{
      let todo=moves;
      if(rec1062&&['sending','ambiguous']
          .includes(rec1062.state)){
        for(let k=0;;k++){
          const rem=await remainingDeliver1062(before,moves);
          if(rem){todo=rem;break}
          await wait1045(Math.min(60000,
            1000*Math.pow(2,Math.min(k,6))));
        }
        if(!todo.length){done1062();return}
        set1062('unsent');
      }
      for(const mv of todo){
        let r=null;
        for(let i1060=0;;i1060++){
          set1062('sending');
          r=typeof houseRpc255==='function'?
            await houseRpc255(
              'etranom_house_build_deliver_v253',
              {p_stage:stage,p_material:mv.key,
               p_amount:mv.take}):{ok:false,missing:true};
          if(r&&r.ambiguous1061){
            set1062('ambiguous');
            const rem=await remainingDeliver1062(
              before,[mv]);
            if(rem&&!rem.length){
              r={ok:true,data:null};break}
            if(rem&&rem[0].take<mv.take){
              mv.take=rem[0].take;set1062('unsent');continue}
            if(rem){set1062('unsent');continue}
            await wait1045(Math.min(60000,
              1000*Math.pow(2,Math.min(i1060,6))));
            continue;
          }
          if(!(r&&r.offline&&!r.missing))break;
          set1062('unsent');
          await wait1045(Math.min(60000,
            1000*Math.pow(2,Math.min(i1060,6))));
        }
        if(r&&r.stale){pause1062();return}
        if(r&&!r.ok&&!r.missing&&!r.offline){
          done1062();
          restore1045(before);
          toast('تحویل مواد ثبت نشد؛ موادت برگشت، دوباره بزن.');
          if(typeof showHouseBuild253==='function')
            showHouseBuild253(d,p);
          return;
        }
      }
      if(full&&typeof houseRpc255==='function'){
        /* place/readyAt sync is idempotent: finish it before
           the journal record leaves, reload cannot lose it */
        for(let i1062=0;i1062<8;i1062++){
          const r=await houseRpc255(
            'etranom_house_build_sync_v963',
            {p_place:[-1,0,1].includes(place)?place:0,
             p_ready_at_ms:Math.max(0,
               Math.floor(+readyAt||0))}).catch(()=>null);
          if(r&&(r.ok||(!r.offline&&!r.ambiguous1061)))
            break;
          await wait1045(Math.min(30000,
            1000*Math.pow(2,Math.min(i1062,5))));
        }
      }
      done1062();
    });
  }
  if(window.__pending1062){
    window.__pending1062.register('house',rec=>
      houseConfirm1045(rec.fn,rec.args,rec.snap,
        rec.errMsg,rec));
    window.__pending1062.register('house-deliver',rec=>
      deliverConfirm1062(rec.d,rec.p,rec.moves,rec.stage,
        rec.full,rec.place,rec.readyAt,rec.snap,rec));
  }
  if(typeof chooseHouseType253==='function'){
    chooseHouseType253=function(d,p,t){
      if(noSession1087(
        'برای ساخت خانه باید آنلاین و وارد حساب باشی.'))
        return;
      const mine=typeof myPlot==='function'?myPlot():null;
      if(!mine||mine.district!==d||mine.plot!==p||
         !Number.isInteger(t)||t<1||t>20)
        return toast('این قطعه مال تو نیست یا ساختمان درست نیست.');
      if(t<=(mine.type||0))
        return toast('این ساختمان یا بالاترش را ساخته‌ای.');
      if(S.lv<houseLevel(t))
        return toast('سطح '+fa(houseLevel(t))+' لازم است.');
      const b=typeof houseBuildState253==='function'?
        houseBuildState253():null;
      if(b&&!b.complete&&b.type&&b.type!==t)
        return toast('اول ساخت فعلی را کامل کن؛ نقشه وسط ساخت عوض نمی‌شود.');
      if(b&&!b.complete&&b.type===t)
        return showHouseBuild253(d,p);
      const cost=typeof houseCoinCost256==='function'?
        houseCoinCost256(t):0;
      if(S.coins<cost)
        return toast('سکه کافی نیست؛ هزینه ارتقای این ساختمان 🪙 '+fa(cost)+' است.');
      if(doubleTap1088('house:choose:'+d+':'+p+':'+t))
        return Promise.resolve(); /* v1088 */
      const before=snap1045();
      const keepPlace=b&&[-1,0,1].includes(b.place)?
        b.place:0;
      S.coins-=cost;
      S.houseBuild={district:d,plot:p,type:t,stage:0,
        delivered:{},complete:false,place:keepPlace,
        readyAt:0,startedAt:Date.now()};
      if(typeof houseSyncLegacy255==='function')
        houseSyncLegacy255();
      if(typeof hud==='function')hud();
      if(typeof save==='function')save();
      if(cost>0)
        toast('🪙 هزینه ارتقای ساختمان پرداخت شد: '+
          fa(cost)+' سکه.');
      showHouseBuild253(d,p);
      houseConfirm1045('etranom_house_build_choose_v253',
        {p_type:t},before,
        'نقشه ساختمان ثبت نشد؛ سکه‌ات برگشت، دوباره بزن.');
      return Promise.resolve();
    };
    chooseHouseType=chooseHouseType253;
  }
  if(typeof deliverHouseMats253==='function'){
    deliverHouseMats253=function(d,p){
      if(doubleTap1088('houseFlow1096:'))
        return Promise.resolve(); /* v1096 */
      if(noSession1087(
        'برای ساخت خانه باید آنلاین و وارد حساب باشی.'))
        return;
      const b=typeof houseBuildState253==='function'?
        houseBuildState253():null;
      if(!b||b.complete||b.district!==d||b.plot!==p)
        return toast('ساخت فعالی در این قطعه نداری.');
      const stage=b.stage+1;
      const moves=[];
      for(const m of houseStageMats(b.type,stage)){
        const need=m.n-(b.delivered[m.key]||0);
        const take=Math.max(0,Math.min(need,matHave(m.key)));
        if(take>0)moves.push({key:m.key,take});
      }
      if(!moves.length)
        return toast('ماده‌ای برای تحویل نداری.');
      if(doubleTap1088('house:deliver:'+d+':'+p))
        return Promise.resolve(); /* v1088 */
      const before=snap1045();
      for(const mv of moves){
        matTake(mv.key,mv.take);
        b.delivered[mv.key]=(b.delivered[mv.key]||0)+mv.take;
      }
      const full=houseStageMats(b.type,stage)
        .every(m=>(b.delivered[m.key]||0)>=m.n);
      if(full&&!b.readyAt)
        b.readyAt=Date.now()+stageSec1045(b.type,stage)*1000;
      if(typeof houseSyncLegacy255==='function')
        houseSyncLegacy255();
      if(typeof hud==='function')hud();
      if(typeof save==='function')save();
      toast(full?
        '🔨 سازنده شروع کرد — مرحله '+fa(stage)+
        ' ساخته می‌شود.':
        '📦 مواد به انبار ساخت قطعه تحویل شد.');
      showHouseBuild253(d,p);
      deliverConfirm1062(d,p,moves,stage,full,b.place,
        b.readyAt,before,null);
      return Promise.resolve();
    };
  }
  if(typeof buildHouseStage253==='function'){
    buildHouseStage253=function(d,p){
      if(doubleTap1088('houseFlow1096:'))
        return Promise.resolve(); /* v1096 */
      if(noSession1087(
        'برای ساخت خانه باید آنلاین و وارد حساب باشی.'))
        return;
      const b=typeof houseBuildState253==='function'?
        houseBuildState253():null;
      if(!b||b.complete||b.district!==d||b.plot!==p)
        return toast('ساخت فعالی در این قطعه نداری.');
      const stage=b.stage+1;
      if(!houseStageMats(b.type,stage)
         .every(m=>(b.delivered[m.key]||0)>=m.n))
        return toast('مواد این مرحله کامل تحویل نشده است.');
      const rem=b.readyAt?Math.max(0,
        Math.ceil((b.readyAt-Date.now())/1000)):0;
      if(!b.readyAt){
        b.readyAt=Date.now()+stageSec1045(b.type,stage)*1000;
        if(typeof save==='function')save();
        toast('🏗️ ساخت مرحله '+fa(stage)+' شروع شد.');
        showHouseBuild253(d,p);
        return Promise.resolve();
      }
      if(rem>0){
        toast('⏳ هنوز در حال ساخت است — '+
          fa(rem)+' ثانیه مانده.');
        showHouseBuild253(d,p);
        return Promise.resolve();
      }
      if(doubleTap1088('house:build:'+d+':'+p))
        return Promise.resolve(); /* v1088 */
      const before=snap1045();
      b.stage=stage;b.delivered={};b.readyAt=0;
      b.builtAt=Date.now();
      if(b.stage>=5){
        b.complete=true;
        const mine=typeof myPlot==='function'?myPlot():null;
        if(mine)mine.type=b.type;
      }
      if(typeof houseSyncLegacy255==='function')
        houseSyncLegacy255();
      if(typeof hud==='function')hud();
      if(typeof save==='function')save();
      toast('🏗️ مرحله '+fa(b.stage)+' از ۵ ساخته شد!');
      if(b.complete&&typeof showPlot==='function')
        showPlot(d,p);
      else showHouseBuild253(d,p);
      houseConfirm1045(stage>=5?
        'etranom_house_build_finish_v253':
        'etranom_house_build_stage_v253',
        stage>=5?{p_type:b.type}:{p_stage:stage},before,
        'ثبت مرحله انجام نشد؛ ساخت سر جایش ماند، دوباره بزن.');
      return Promise.resolve();
    };
    buildHouseStage=buildHouseStage253;
  }
  let cancelArm1045=0,cancelArmKey1094='';
  if(typeof window!=='undefined'){
    window.cancelHouseBuild962=function(d,p){
      if(doubleTap1088('houseFlow1096:'))
        return Promise.resolve(); /* v1096 */
      if(noSession1087(
        'برای ساخت خانه باید آنلاین و وارد حساب باشی.'))
        return;
      const b=typeof houseBuildState253==='function'?
        houseBuildState253():null;
      if(!b||b.complete||!b.type)
        return toast('ساخت فعالی برای لغو نیست.');
      /* v1093 the cancel confirm itself must never be
         blown through by one fast double tap: the first
         tap arms, the second half of that same double
         tap (inside 700ms) is silent and keeps the arm,
         only a deliberate tap after the window cancels.
         The arm time is exposed so the build panel button
         can really switch to its confirm label (it read
         the old v962 arm, which nothing sets any more). */
      /* v1094 the arm is bound to this exact build:
         district, plot, house type, stage and the
         delivered materials the refund would return.
         If the stage advances, more materials are
         delivered or a different build starts inside
         the 15s window, the old warning must not
         cancel the new state sight unseen; that tap
         re-arms with a fresh warning instead. */
      const armKey1094=[d,p,b.type,b.stage,
        JSON.stringify(Object.entries(b.delivered||{})
          .sort())].join(':');
      if(cancelArm1045&&cancelArmKey1094===armKey1094&&
         Date.now()-cancelArm1045<700)
        return Promise.resolve();
      if(!cancelArm1045||cancelArmKey1094!==armKey1094||
         Date.now()-cancelArm1045>15000){
        cancelArm1045=Date.now();
        cancelArmKey1094=armKey1094;
        if(typeof window!=='undefined'){
          window.__cancelArm1093=cancelArm1045;
          window.__cancelArmKey1094=cancelArmKey1094;}
        toast('⚠️ برای لغو ساخت، دوباره دکمهٔ لغو را بزن؛ مواد تحویل‌شدهٔ این مرحله کامل به کوله‌ات برمی‌گردد.');
        showHouseBuild253(d,p);
        return Promise.resolve();
      }
      cancelArm1045=0;cancelArmKey1094='';
      if(typeof window!=='undefined'){
        window.__cancelArm1093=0;
        window.__cancelArmKey1094='';}
      const before=snap1045();
      const keep=(typeof myPlot==='function'&&myPlot())?
        myPlot().type||0:0;
      let refunded=0;
      for(const m of houseStageMats(b.type,b.stage+1)){
        const got=Math.min(m.n,(b.delivered||{})[m.key]||0);
        if(got<=0)continue;
        if(m.key==='skin')S.skin=(S.skin||0)+got;
        else if(m.key==='shard'){
          S.loot=S.loot||{};
          S.loot.shard=(S.loot.shard||0)+got;
        }else{
          S.mats=S.mats||{};
          S.mats[m.key]=(S.mats[m.key]||0)+got;
        }
        refunded+=got;
      }
      S.houseBuild={district:d,plot:p,type:keep,stage:5,
        delivered:{},complete:true,place:b.place||0,
        cancelled963:{type:b.type,stage:b.stage,
          at:Date.now()}};
      if(typeof houseSyncLegacy255==='function')
        houseSyncLegacy255();
      if(typeof hud==='function')hud();
      if(typeof save==='function')save();
      toast('🛑 ساخت لغو شد؛ '+fa(refunded)+
        ' مادهٔ تحویل‌شده به کوله‌ات برگشت و سازنده آزاد شد.');
      if(typeof showPlot==='function')showPlot(d,p);
      houseConfirm1045('etranom_house_build_cancel_v963',{},
        before,
        'لغو ساخت ثبت نشد؛ ساخت سر جایش ماند، دوباره بزن.');
      return Promise.resolve();
    };
  }
  /* ---- market/echo: success toast on the tap ---- */
  const suppress1045=new Map();
  if(typeof toast==='function'){
    const prevToast1045=toast;
    toast=function(msg,...rest){
      const key=String(msg||'');
      const until=suppress1045.get(key)||0;
      if(until>Date.now()){
        suppress1045.delete(key);
        return;
      }
      return prevToast1045(msg,...rest);
    };
  }
  function instantToast1045(ok){
    if(!ok||typeof ok!=='string')return;
    toast(ok);
    /* the confirm reply repeats ok once; suppress that copy */
    suppress1045.set(ok,Date.now()+20000);
  }
  if(typeof mktRpc==='function'){
    const prevMkt1045=mktRpc;
    mktRpc=function(name,args,ok){
      instantToast1045(ok);
      return prevMkt1045(name,args,ok);
    };
  }
  if(typeof echoRpc==='function'){
    const prevEcho1045=echoRpc;
    echoRpc=function(name,args,ok){
      instantToast1045(ok);
      return prevEcho1045(name,args,ok);
    };
  }
  window.__instantActions1045={
    allPurchasesInstant:true,ashHomeInstant:true,
    guildHallInstant:true,mailInstant:true,
    worldBossInstant:true,houseInstant:true,
    marketEchoToastOnTap:true,silentQueue:true,
    exactRollback:true,noInProgressToast:true,
    noServerSlowToast:true,extraButton:false,
    newSql:false};
  if(window.__instantActions1044)
    Object.assign(window.__instantActions1044,
      {allPurchasesInstant1045:true});
  if(window.__claimFast1029)
    Object.assign(window.__claimFast1029,
      {allPurchasesInstant1045:true,
       ashHomeInstant1045:true,guildHallInstant1045:true,
       mailInstant1045:true,houseInstant1045:true});
})();

/* v1046 carpenter house selection + permanent save.
   Eron: after buying a plot and going to the carpenter, the
   20 houses cannot be selected. Root: loadOutsidePlots in
   v959 runs after the v292/v293 empty-plot repairs and copies
   the server row default house_type=1 back over the empty
   plot, so house 1 reads already built and houses 2-20 are
   level-locked at Eron's level: zero select buttons. The
   server default is not a finished cabin until a completed
   five-stage build proves it. Selection also confirms behind
   a still-pending instant plot claim instead of rolling back
   because the plot row has not landed yet. Save itself is
   instant/permanent/no-lag in index (dirty mark, 50ms local
   coalesce, 650ms cloud coalesce, retry until it lands). */
(function(){
  function normalize1046(){
    const mine=typeof S!=='undefined'?S.plot:null;
    if(!mine)return false;
    let b=S.houseBuild;
    const here=b&&b.district===mine.district&&
      b.plot===mine.plot?b:null;
    const completed=here&&here.complete&&here.type?
      here.type:0;
    const active=here&&!here.complete&&here.type?
      here.type:0;
    let changed=false;
    if(completed&&mine.type!==completed){
      mine.type=completed;changed=true;
    }else if(mine.type===1&&completed!==1){
      /* default row / first build running: not built yet */
      mine.type=0;changed=true;
      if(!here){
        S.houseBuild={district:mine.district,plot:mine.plot,
          type:0,stage:5,delivered:{},complete:true};
        b=S.houseBuild;
      }
    }
    if(typeof outsidePlots!=='undefined'&&
       Array.isArray(outsidePlots)){
      const row=outsidePlots.find(v=>v.mine&&
        v.district===mine.district&&v.plot===mine.plot);
      if(row&&row.house_type!==mine.type){
        row.house_type=mine.type;changed=true;
      }
    }
    if(changed){
      if(typeof houseSyncLegacy255==='function')
        houseSyncLegacy255();
      if(typeof save==='function')save();
    }
    return changed;
  }
  if(typeof loadOutsidePlots==='function'){
    const prevLoad1046=loadOutsidePlots;
    loadOutsidePlots=async function(...a){
      const r=await prevLoad1046(...a);
      normalize1046();
      return r;
    };
  }
  if(typeof showCarpenter==='function'){
    const prevCarpenter1046=showCarpenter;
    showCarpenter=function(...a){
      normalize1046();
      return prevCarpenter1046(...a);
    };
  }
  if(typeof houseRpc255==='function'){
    const prevHouseRpc1046=houseRpc255;
    houseRpc255=async function(fn,args){
      if(fn==='etranom_house_build_choose_v253'){
        const uid=typeof accountId502==='function'?
          accountId502():null;
        while(window.__instantPending1044){
          if(uid&&typeof accountCurrent502==='function'&&
             !accountCurrent502(uid))
            return{ok:false,stale:true};
          const flight=window.__claimConfirm1048;
          if(flight)await flight.catch(()=>{});
          /* v1055 a settled flight with pending still set must
             yield on a timer, never spin microtasks/FPS */
          if(window.__instantPending1044)
            await new Promise(r=>setTimeout(r,250));
        }
        if(typeof S!=='undefined'&&!S.plot)
          return{ok:false,error:{message:'plot claim rolled back'}};
      }
      return prevHouseRpc1046(fn,args);
    };
  }
  if(typeof chooseHouseType253==='function'){
    const prevChoose1046=chooseHouseType253;
    chooseHouseType253=function(d,p,t){
      normalize1046();
      const r=prevChoose1046(d,p,t);
      const b=typeof S!=='undefined'?S.houseBuild:null;
      if(b&&!b.complete&&b.type===t&&
         b.district===d&&b.plot===p){
        if(typeof save==='function')save();
        toast('🪚 نقشه «'+HOUSE_TYPES[t-1]+
          '» انتخاب شد؛ مواد مرحله ۱ را به قطعه‌ات ببر.');
      }
      return r;
    };
    chooseHouseType=chooseHouseType253;
  }
  normalize1046();
  window.__carpenterSelect1046={
    emptyPlotNotFinishedCabin:true,allTwentyAnswerTap:true,
    chooseBehindClaimConfirm:true,selectToast:true,
    saveInstantPermanentNoLag:true,extraButton:false,
    newSql:false};
  if(window.__instantActions1045)
    Object.assign(window.__instantActions1045,
      {carpenterSelect1046:true,savePermanent1046:true});
  window.__carpenter1048={chooseWaitsClaimFlight:true,noChooseTimeoutRollback:true,compactTwentyRows:true,idlePermanentSave:true,cloudDirtyGeneration:true,extraButton:false,newSql:false};
  window.__fps1047=Object.assign(window.__fps1047||{},{
    bandCacheBypassLow:true,cityPieceLow:true,
    cityLabelSprite:true,outsideHousePieceLow:true,
    reloadPlaceKept:true,animationKept:true,
    extraButton:false,newSql:false});
  if(window.__instantActions1045)
    Object.assign(window.__instantActions1045,{fps1047:true});
})();

/* v1049 carpenter selection root, second path. Eron bought a
   plot, went to the carpenter and tapping choose among the 20
   houses did nothing. v1046 normalized the empty-plot default
   type 1 only inside showCarpenter/loadOutsidePlots, but Dara's
   npcPanel in outside-workshop-v891 captured the pre-v959
   showCarpenter and calls it directly, bypassing normalize:
   house 1 read built (no button) and 2-20 level-locked, so
   zero selectable houses at level 3. Locked-house toasts also
   sat at z-index 40 under the z-50 panel, invisible. Now every
   carpenter entry (Dara, claim, plot, choose) normalizes/adopts
   the owned plot first, locked taps answer inside the panel,
   and toast rides above the panel. Save instant/permanent/
   no-lag is in index v1049 (50ms idle local cap, 120ms cloud
   coalesce, keepalive cloud on hide/pagehide). */
(function(){
  function normalize1049(){
    if(typeof S==='undefined')return false;
    let changed=false;
    if(!S.plot&&typeof outsidePlots!=='undefined'&&
       Array.isArray(outsidePlots)){
      const row=outsidePlots.find(v=>v.mine);
      if(row){S.plot={district:row.district,plot:row.plot,
        type:row.house_type||0};changed=true;}
    }
    const mine=S.plot;
    if(!mine)return changed;
    const b=S.houseBuild;
    const here=b&&b.district===mine.district&&
      b.plot===mine.plot?b:null;
    const completed=here&&here.complete&&here.type?
      here.type:0;
    if(completed&&mine.type!==completed){
      mine.type=completed;changed=true;
    }else if(mine.type===1&&completed!==1){
      mine.type=0;changed=true;
      if(!here)S.houseBuild={district:mine.district,
        plot:mine.plot,type:0,stage:5,delivered:{},
        complete:true};
    }
    if(typeof outsidePlots!=='undefined'&&
       Array.isArray(outsidePlots)){
      const row=outsidePlots.find(v=>v.mine&&
        v.district===mine.district&&v.plot===mine.plot);
      if(row&&row.house_type!==mine.type){
        row.house_type=mine.type;changed=true;
      }
    }
    if(changed){
      if(typeof houseSyncLegacy255==='function')
        houseSyncLegacy255();
      if(typeof save==='function')save();
    }
    return changed;
  }
  function status1049(msg){
    try{
      const el=document.getElementById('carpenterMsg1049');
      if(el)el.textContent=msg;
    }catch(e){}
    if(typeof toast==='function')toast(msg);
  }
  function ensureStatus1049(){
    try{
      const pn=document.getElementById('panel');
      if(!pn||document.getElementById('carpenterMsg1049'))
        return;
      if(!pn.innerHTML.includes('نجار بیرون شهر'))return;
      const div=document.createElement('div');
      div.id='carpenterMsg1049';div.className='sub';
      div.setAttribute('role','status');
      const h2=pn.querySelector('h2');
      if(h2&&h2.nextSibling)pn.insertBefore(div,h2.nextSibling);
      else pn.insertBefore(div,pn.firstChild);
    }catch(e){}
  }
  if(typeof showCarpenter==='function'){
    const prevCarpenter1049=showCarpenter;
    showCarpenter=function(...a){
      normalize1049();
      const r=prevCarpenter1049(...a);
      ensureStatus1049();
      return r;
    };
  }
  if(typeof npcPanel==='function'){
    const prevNpc1049=npcPanel;
    npcPanel=function(b,...rest){
      if(b&&b.id==='outside-carpenter'){
        normalize1049();
        const mine=typeof S!=='undefined'?S.plot:null;
        const act=typeof houseBuildState253==='function'?
          houseBuildState253():null;
        if(mine&&!(act&&!act.complete&&act.type)){
          /* Dara route: current carpenter chain, normalized,
             never the captured pre-v959 list */
          return showCarpenter(mine.district,mine.plot);
        }
      }
      return prevNpc1049(b,...rest);
    };
  }
  if(typeof chooseHouseType253==='function'){
    const prevChoose1049=chooseHouseType253;
    chooseHouseType253=function(d,p,t){
      normalize1049();
      const mine=typeof S!=='undefined'?S.plot:null;
      if(mine&&(mine.district!==d||mine.plot!==p)){
        d=mine.district;p=mine.plot;
      }
      if(!mine){
        status1049('اول یک قطعه بخر؛ بعد پیش نجار نقشه را انتخاب کن.');
        return;
      }
      const need=typeof houseLevel==='function'?
        houseLevel(t):1+(t-1)*5;
      if(typeof S!=='undefined'&&S.lv<need){
        status1049('🏠 «'+HOUSE_TYPES[t-1]+'» سطح '+
          fa(need)+' لازم دارد؛ سطح تو '+fa(S.lv)+
          ' است. خانه‌های باز برای سطحت قابل انتخاب‌اند.');
        return;
      }
      return prevChoose1049(d,p,t);
    };
    chooseHouseType=chooseHouseType253;
  }
  normalize1049();
  window.__carpenter1049={
    daraRouteNormalized:true,emptyPlotSelectable:true,
    lockedAnswerInPanel:true,toastAbovePanel:true,
    stalePlotRedirect:true,saveInstantPermanentNoLag:true,
    allPurchasesInstant:true,noServerSlowToast:true,
    extraButton:false,newSql:false};
  if(window.__instantActions1045)
    Object.assign(window.__instantActions1045,
      {carpenter1049:true,save1049:true});
})();

/* v1050 carpenter ownership + instant purchases, second roots.
   Eron bought a plot, went to the carpenter and choosing among
   the 20 houses still did nothing. Root found here: the original
   loadOutsidePlots copies a stale server map over local state --
   if that map has no mine row yet (claim confirm / map refresh
   lag), it sets S.plot=null and S.houseBuild=null, wiping the
   bought plot and any chosen plan; the carpenter then answers
   "buy a plot" or swallows the tap. Now a canonical owned plot
   for this account survives a stale map (unless that exact plot
   is shown owned by someone else), a choose tap made before
   ownership lands is kept and applied the moment it lands, and
   Dara with an active build opens the stage panel directly.
   Purchases: market buy/cancel/list/auction/trade/bid move
   coins+item on the tap itself (row cache from index), exact
   snapshot rollback on a deterministic refusal, and market /
   echo / admin actions queue silently behind each other so no
   "in progress" or "server connection slow" toast can reach
   Eron. Entry auto-retry and permanent backup save are in
   index v1050. No extra button, no new SQL. */
(function(){
  if(typeof window!=='undefined'&&window.__v1050)return;
  const clone1050=v=>v?JSON.parse(JSON.stringify(v)):null;
  let queuedChoose1050=null,loadFlight1050=null;
  function status1050(msg){
    try{
      const el=document.getElementById('carpenterMsg1049');
      if(el)el.textContent=msg;
    }catch(e){}
    if(typeof toast==='function')toast(msg);
  }
  function ensureStatus1050(){
    try{
      const pn=document.getElementById('panel');
      if(!pn||document.getElementById('carpenterMsg1049'))
        return;
      if(!pn.innerHTML.includes('نجار بیرون شهر'))return;
      const div=document.createElement('div');
      div.id='carpenterMsg1049';div.className='sub';
      div.setAttribute('role','status');
      const h2=pn.querySelector('h2');
      if(h2&&h2.nextSibling)pn.insertBefore(div,h2.nextSibling);
      else pn.insertBefore(div,pn.firstChild);
    }catch(e){}
  }
  function normalize1050(){
    if(typeof S==='undefined')return null;
    let changed=false;
    if(!S.plot&&S.houseBuild&&
       Number.isInteger(S.houseBuild.district)&&
       Number.isInteger(S.houseBuild.plot)){
      S.plot={district:S.houseBuild.district,
        plot:S.houseBuild.plot,
        type:S.houseBuild.complete&&S.houseBuild.type?
          S.houseBuild.type:0};
      changed=true;
    }
    if(!S.plot&&typeof outsidePlots!=='undefined'&&
       Array.isArray(outsidePlots)){
      const row=outsidePlots.find(v=>v.mine);
      if(row){S.plot={district:row.district,plot:row.plot,
        type:row.house_type||0};changed=true;}
    }
    const mine=S.plot;
    if(!mine){
      if(changed&&typeof save==='function')save();
      return null;
    }
    const b=S.houseBuild;
    const here=b&&b.district===mine.district&&
      b.plot===mine.plot?b:null;
    const completed=here&&here.complete&&here.type?
      here.type:0;
    if(completed&&mine.type!==completed){
      mine.type=completed;changed=true;
    }else if(mine.type===1&&completed!==1){
      mine.type=0;changed=true;
      if(!here)S.houseBuild={district:mine.district,
        plot:mine.plot,type:0,stage:5,delivered:{},
        complete:true};
    }
    if(typeof outsidePlots!=='undefined'&&
       Array.isArray(outsidePlots)){
      const row=outsidePlots.find(v=>v.mine&&
        v.district===mine.district&&v.plot===mine.plot);
      if(row&&row.house_type!==mine.type){
        row.house_type=mine.type;changed=true;
      }
    }
    if(changed){
      if(typeof houseSyncLegacy255==='function')
        houseSyncLegacy255();
      if(typeof save==='function')save();
    }
    return mine;
  }
  function preserve1050(beforePlot,beforeBuild){
    normalize1050();
    if(typeof S==='undefined'||S.plot||!beforePlot)return;
    if(typeof isCanonicalPlot959==='function'&&
       !isCanonicalPlot959(beforePlot.district,beforePlot.plot))
      return;
    if(S.posUser&&typeof currentUser!=='undefined'&&
       currentUser&&S.posUser!==currentUser.id)return;
    if(typeof outsidePlots!=='undefined'&&
       Array.isArray(outsidePlots)){
      const other=outsidePlots.find(v=>!v.mine&&
        v.district===beforePlot.district&&
        v.plot===beforePlot.plot);
      if(other)return; /* exact plot truly taken: no resurrect */
    }
    S.plot=clone1050(beforePlot);
    if(beforeBuild&&!S.houseBuild)
      S.houseBuild=clone1050(beforeBuild);
    if(typeof outsidePlots!=='undefined'&&
       Array.isArray(outsidePlots)&&
       !outsidePlots.some(v=>v.mine)){
      outsidePlots.push({district:S.plot.district,
        plot:S.plot.plot,house_type:S.plot.type||0,
        hero_name:typeof profileName!=='undefined'?
          profileName:'',mine:true});
    }
    normalize1050();
    if(typeof save==='function')save();
  }
  let prevChoose1050=null;
  function applyQueued1050(){
    if(!queuedChoose1050)return;
    const mine=normalize1050();
    if(!mine)return;
    const q=queuedChoose1050;queuedChoose1050=null;
    if(q.uid&&typeof accountCurrent502==='function'&&
       !accountCurrent502(q.uid))return;
    if(prevChoose1050)
      prevChoose1050(mine.district,mine.plot,q.t);
  }
  if(typeof loadOutsidePlots==='function'){
    const prevLoad1050=loadOutsidePlots;
    loadOutsidePlots=async function(...a){
      const beforePlot=typeof S!=='undefined'?
        clone1050(S.plot):null;
      const beforeBuild=typeof S!=='undefined'?
        clone1050(S.houseBuild):null;
      const r=await prevLoad1050(...a);
      preserve1050(beforePlot,beforeBuild);
      applyQueued1050();
      return r;
    };
  }
  function refreshOwnership1050(){
    if(loadFlight1050)return loadFlight1050;
    if(typeof loadOutsidePlots!=='function')
      return Promise.resolve(null);
    loadFlight1050=Promise.resolve(loadOutsidePlots())
      .catch(()=>null)
      .finally(()=>{loadFlight1050=null});
    return loadFlight1050;
  }
  if(typeof showCarpenter==='function'){
    const prevCarpenter1050=showCarpenter;
    showCarpenter=function(...a){
      const mine=normalize1050();
      const r=prevCarpenter1050(...a);
      ensureStatus1050();
      if(!mine){
        status1050('اگر قطعه خریده‌ای، مالکیتش را پیدا می‌کنم؛ انتخابت همین‌جا می‌ماند.');
        refreshOwnership1050().then(()=>{
          const m2=normalize1050();
          try{
            const pn=document.getElementById('panel');
            if(m2&&pn&&pn.innerHTML.includes('نجار بیرون شهر'))
              showCarpenter(m2.district,m2.plot);
            else if(!m2&&pn&&
              pn.innerHTML.includes('نجار بیرون شهر'))
              status1050('اول یک قطعه بخر؛ بعد پیش نجار نقشه را انتخاب کن.');
          }catch(e){}
        });
      }
      return r;
    };
  }
  if(typeof npcPanel==='function'){
    const prevNpc1050=npcPanel;
    npcPanel=function(b,...rest){
      if(b&&b.id==='outside-carpenter'){
        const mine=normalize1050();
        if(mine){
          const act=typeof houseBuildState253==='function'?
            houseBuildState253():null;
          if(act&&!act.complete&&act.type&&
             typeof showHouseBuild253==='function')
            return showHouseBuild253(mine.district,mine.plot);
          return showCarpenter(mine.district,mine.plot);
        }
        const r=prevNpc1050(b,...rest);
        refreshOwnership1050().then(()=>{
          const m2=normalize1050();
          try{
            const pn=document.getElementById('panel');
            if(m2&&pn&&pn.innerHTML.includes('نجار'))
              showCarpenter(m2.district,m2.plot);
          }catch(e){}
        });
        return r;
      }
      return prevNpc1050(b,...rest);
    };
  }
  if(typeof chooseHouseType253==='function'){
    prevChoose1050=chooseHouseType253;
    chooseHouseType253=function(d,p,t){
      if(typeof window!=='undefined'&&
         window.__houseFlow1096&&
         window.__houseFlow1096())
        return; /* v1096 claim blow-through never chooses */
      t=Math.max(1,Math.min(20,Math.floor(+t)||1));
      const need=typeof houseLevel==='function'?
        houseLevel(t):1+(t-1)*5;
      if(typeof S!=='undefined'&&S.lv<need){
        status1050('🏠 «'+HOUSE_TYPES[t-1]+'» سطح '+
          fa(need)+' لازم دارد؛ سطح تو '+fa(S.lv)+
          ' است. خانه‌های باز برای سطحت قابل انتخاب‌اند.');
        return;
      }
      const mine=normalize1050();
      if(!mine){
        queuedChoose1050={t,
          uid:typeof accountId502==='function'?
            accountId502():null};
        status1050('🪚 انتخاب «'+HOUSE_TYPES[t-1]+
          '» نگه داشته شد؛ قطعه‌ات را پیدا می‌کنم و همان نقشه را انتخاب می‌کنم.');
        refreshOwnership1050().then(()=>{
          if(queuedChoose1050&&!normalize1050()){
            queuedChoose1050=null;
            status1050('اول یک قطعه بخر؛ بعد پیش نجار نقشه را انتخاب کن.');
          }
        });
        return;
      }
      const act=typeof houseBuildState253==='function'?
        houseBuildState253():null;
      if(act&&!act.complete&&act.type===t&&
         typeof showHouseBuild253==='function')
        return showHouseBuild253(mine.district,mine.plot);
      if(t<=(mine.type||0)&&(!act||act.complete)){
        status1050('🏠 «'+HOUSE_TYPES[t-1]+
          '» همین حالا ساخته شده است؛ نقشه بالاتر را انتخاب کن.');
        return;
      }
      return prevChoose1050(mine.district,mine.plot,t);
    };
    chooseHouseType=chooseHouseType253;
  }
  /* ---- instant purchases: silent queues + same-frame market ---- */
  const mktPending1050=[];
  const suppressToast1050=new Map();
  function snapMarket1050(){
    return{coins:S.coins,skin:S.skin,pot:S.pot,
      ashBond:S.ashBond,loot:clone1050(S.loot||{})};
  }
  function restoreMarket1050(snap){
    if(!snap)return;
    const a=snap.after1059,rb=window.__rollbackDelta1059;
    if(a&&typeof rb==='function'){
      /* v1059 reverse only the market tap; progress made
         while its confirm queued behind the hero survives */
      S.coins=Math.min(999999999,
        rb(S.coins,snap.coins,a.coins,'coins'));
      S.skin=rb(S.skin,snap.skin,a.skin,'skin');
      S.pot=rb(S.pot,snap.pot,a.pot,'pot');
      S.ashBond=rb(S.ashBond,snap.ashBond,a.ashBond,'ashBond');
      S.loot=rb(S.loot,snap.loot,a.loot,'loot');
    }else{
      S.coins=snap.coins;S.skin=snap.skin;S.pot=snap.pot;
      S.ashBond=snap.ashBond;S.loot=clone1050(snap.loot);
    }
    if(typeof hud==='function')hud();
    if(typeof save==='function')save();
  }
  function itemDelta1050(key,qty){
    if(!key||!qty)return;
    if(key==='skin')S.skin=Math.max(0,(S.skin||0)+qty);
    else if(key==='pot')S.pot=Math.max(0,(S.pot||0)+qty);
    else if(String(key).startsWith('named:')){
      S.loot=S.loot||{};S.loot.named=S.loot.named||{};
      const n=String(key).slice(6);
      S.loot.named[n]=Math.max(0,(S.loot.named[n]||0)+qty);
    }else{
      S.loot=S.loot||{};
      S.loot[key]=Math.max(0,(S.loot[key]||0)+qty);
    }
  }
  function applyMarket1050(name,args){
    if(typeof S==='undefined'||!args)return null;
    const rows=window.__mktRows1050||[];
    const trades=window.__mktTrades1050||{};
    let snap=null;
    const begin=()=>{snap=snapMarket1050();return snap};
    if(name==='etranom_v203_market_buy'){
      const r=rows.find(v=>v.id===args.p_listing_id);
      if(!r)return null;
      const unit=Math.max(0,Math.floor(+r.price||+r.unit_price)||0);
      const qty=Math.max(1,Math.floor(+r.quantity)||1);
      const total=unit*qty;
      if((S.coins||0)<total)return null;
      begin();S.coins-=total;
      itemDelta1050(r.item_key||r.item_id,qty);
      S.ashBond=(S.ashBond||0)+1;
    }else if(name==='etranom_v203_market_cancel'){
      const r=rows.find(v=>v.id===args.p_listing_id);
      if(!r)return null;
      begin();
      itemDelta1050(r.item_key||r.item_id,
        Math.max(1,Math.floor(+r.quantity)||1));
    }else if(name==='etranom_v203_market_list'||
      name==='etranom_v203_auction_create'||
      name==='etranom_v203_trade_create'){
      const qty=Math.max(1,Math.floor(+args.p_quantity)||1);
      begin();itemDelta1050(args.p_item_key,-qty);
    }else if(name==='etranom_v203_auction_bid'){
      const amt=Math.max(0,Math.floor(+args.p_amount)||0);
      if(!amt||(S.coins||0)<amt)return null;
      begin();S.coins-=amt;
    }else if(name==='etranom_v203_trade_respond'){
      const o=(trades.incoming||[])
        .find(v=>v.id===args.p_offer_id);
      if(!o||!args.p_accept)return null;
      const a=o.proposer_assets||{};
      const coins=Math.max(0,Math.floor(
        +(o.receiver_assets||{}).coins)||0);
      if((S.coins||0)<coins)return null;
      begin();S.coins-=coins;
      itemDelta1050(a.item_key,
        Math.max(1,Math.floor(+a.quantity)||1));
      S.ashBond=(S.ashBond||0)+1;
    }else if(name==='etranom_v203_trade_cancel'){
      const o=(trades.outgoing||[])
        .find(v=>v.id===args.p_offer_id);
      if(!o)return null;
      const a=o.proposer_assets||{};
      begin();
      itemDelta1050(a.item_key,
        Math.max(1,Math.floor(+a.quantity)||1));
    }
    if(snap){
      snap.after1059=snapMarket1050();
      if(typeof hud==='function')hud();
      if(typeof save==='function')save();
    }
    return snap;
  }
  if(typeof toast==='function'){
    const prevToast1050=toast;
    toast=function(msg,...rest){
      const key=String(msg||'');
      if(/در حال انجام|در حال آماده‌شدن|اتصال سرور کند/.test(key))
        return; /* never reaches Eron, actions queue instead */
      const until=suppressToast1050.get(key)||0;
      if(until>Date.now())return;
      /* v1063 a failure toast from another system must never
         roll back a pending market tap; only the market
         confirm's own deterministic outcome does that */
      return prevToast1050(msg,...rest);
    };
  }
  function instantOk1050(ok){
    if(!ok||typeof ok!=='string')return;
    if(typeof toast==='function')toast(ok);
    /* v1086 root: duplicate suppression lasted only 20s,
       but a busy-server confirm can land minutes later and
       repeated the same success toast over whatever Eron was
       doing then. The confirm now receives ok=null, so the
       instant toast is the only copy however long it takes,
       and a later different tap with the same message still
       answers at once instead of being time-suppressed. */
  }
  if(typeof mktApply==='function'){
    const prevMktApply1060=mktApply;
    mktApply=function(r){
      const snap=mktPending1050[0];
      const merge=window.__mergeServer1060;
      if(!snap||!snap.after1059||typeof merge!=='function')
        return prevMktApply1060(r);
      const cur=snapMarket1050();
      const out=prevMktApply1060(r);
      const server=snapMarket1050(),after=snap.after1059;
      S.coins=Math.min(999999999,merge(
        cur.coins,after.coins,server.coins,'coins'));
      S.skin=merge(cur.skin,after.skin,server.skin,'skin');
      S.pot=merge(cur.pot,after.pot,server.pot,'pot');
      S.ashBond=merge(
        cur.ashBond,after.ashBond,server.ashBond,'ashBond');
      S.loot=merge(cur.loot,after.loot,server.loot,'loot');
      if(typeof hud==='function')hud();
      if(typeof save==='function')save();
      return out;
    };
  }
  /* v1086 instant success must be possible on the tap:
     a market buy/trade accept/bid beyond the coins in hand,
     a listing beyond the items in hand, or any market/echo
     tap with no live session used to toast success first and
     only fail when the server answered. It now answers the
     real reason the same frame, journals/sends nothing, and
     an exact double tap while the first confirm is queued
     joins that one tap instead of buying/challenging twice. */
  const tapKey1086=(name,args)=>{try{
    return name+'|'+JSON.stringify(args||{})}catch(e){
    return String(name)}};
  const owned1086=key=>{
    if(typeof S==='undefined'||!key)return 0;
    if(key==='skin')return S.skin||0;
    if(key==='pot')return S.pot||0;
    if(String(key).startsWith('named:'))
      return (S.loot&&S.loot.named&&
        S.loot.named[String(key).slice(6)])||0;
    return (S.loot&&S.loot[key])||0};
  const impossibleMarket1086=(name,args)=>{
    if(typeof currentUser==='undefined'||!currentUser)
      return 'برای بازار خاکستر باید آنلاین و وارد حساب باشی.';
    if(typeof S==='undefined'||!args)return '';
    if(name==='etranom_v203_market_buy'){
      const r=(window.__mktRows1050||[]).find(
        v=>v.id===args.p_listing_id);
      if(r){
        const total=Math.max(0,Math.floor(
          +r.price||+r.unit_price)||0)*
          Math.max(1,Math.floor(+r.quantity)||1);
        if((S.coins||0)<total)
          return 'سکه‌ات برای این خرید کافی نیست.'}}
    if(name==='etranom_v203_auction_bid'&&
       Math.max(0,Math.floor(+args.p_amount)||0)>(S.coins||0))
      return 'سکه‌ات برای این پیشنهاد کافی نیست.';
    if(['etranom_v203_market_list',
        'etranom_v203_auction_create',
        'etranom_v203_trade_create'].includes(name)&&
       Math.max(1,Math.floor(+args.p_quantity)||1)>
         owned1086(args.p_item_key))
      return 'این تعداد کالا در کیفت نداری.';
    if(name==='etranom_v203_trade_respond'&&args.p_accept){
      const o=((window.__mktTrades1050||{}).incoming||[])
        .find(v=>v.id===args.p_offer_id);
      const coins=o?Math.max(0,Math.floor(
        +((o.receiver_assets||{}).coins))||0):0;
      if(o&&(S.coins||0)<coins)
        return 'سکه‌ات برای پذیرفتن این پیمان کافی نیست.'}
    return ''};
  if(typeof mktRpc==='function'){
    const prevMkt1050=mktRpc;
    let mktChain1050=Promise.resolve();
    const mktTaps1086=new Map();
    mktRpc=function(name,args,ok){
      const key1086=tapKey1086(name,args);
      if(mktTaps1086.has(key1086))
        return mktTaps1086.get(key1086);
      const impossible1086=impossibleMarket1086(name,args);
      if(impossible1086){
        if(typeof toast==='function')toast(impossible1086);
        return Promise.resolve(false)}
      window.__mktPending1525=(window.__mktPending1525||0)+1; /* v1525 cloud save waits for optimistic market tap, no double charge */
      const snap=applyMarket1050(name,args);
      window.__mktCache1250=null; /* v1504 tap itself stales the cached panel body */
      if(snap)mktPending1050.push(snap);
      instantOk1050(ok);
      /* v1062 journal the tap with its rollback snapshot
         before it queues, so reload cannot lose the confirm
         or deduct the optimistic buy a second time */
      const rec1062=window.__pending1062&&
        typeof currentUser!=='undefined'&&currentUser?
        window.__pending1062.add({kind:'market',fn:name,
          args,ok,snap}).id:null;
      const run=async()=>{
        if(rec1062)window.__pending1062Next=
          {kind:'market',id:rec1062};
        try{
          const outcome1063=await prevMkt1050(name,args,null); /* v1086 */
          if(outcome1063===false&&snap)
            restoreMarket1050(snap);
          return outcome1063;
        }catch(e){
          if(snap)restoreMarket1050(snap);
          throw e;
        }finally{
          const i=mktPending1050.indexOf(snap);
          if(i>=0)mktPending1050.splice(i,1);
        }};
      const p=mktChain1050.then(run,run);
      mktChain1050=p.catch(()=>{});
      mktTaps1086.set(key1086,p);
      const done1086=()=>{if(mktTaps1086.get(key1086)===p)
        mktTaps1086.delete(key1086)};
      p.then(done1086,done1086);
      p.then(()=>{window.__mktPending1525=Math.max(0,(window.__mktPending1525||1)-1)},()=>{window.__mktPending1525=Math.max(0,(window.__mktPending1525||1)-1)});
      return p;
    };
    if(window.__pending1062)
      window.__pending1062.register('market',rec=>{
        if(['sending','ambiguous'].includes(rec.state)){
          /* may have committed: keep optimistic tap, no
             second send, no rollback */
          if(typeof save==='function')save();
          window.__pending1062.remove(rec.id);
          return Promise.resolve('ambiguous');
        }
        /* v1063 resume joins the same silent queue as a live
           tap, so snapshots/outcomes can never cross */
        const run=async()=>{
          const snap=rec.snap||null;
          if(snap)mktPending1050.push(snap);
          window.__pending1062Next={kind:'market',id:rec.id};
          try{
            const outcome1063=
              await prevMkt1050(rec.fn,rec.args,null);
            if(outcome1063===false&&snap)
              restoreMarket1050(snap);
            return outcome1063;
          }catch(e){
            if(snap)restoreMarket1050(snap);
            throw e;
          }finally{
            const i=mktPending1050.indexOf(snap);
            if(i>=0)mktPending1050.splice(i,1);
          }};
        const p=mktChain1050.then(run,run);
        mktChain1050=p.catch(()=>{});
        return p;
      });
  }
  if(typeof echoRpc==='function'){
    const prevEcho1050=echoRpc;
    let echoChain1050=Promise.resolve();
    const echoTaps1086=new Map();
    echoRpc=function(name,args,ok){
      const key1086=tapKey1086(name,args);
      if(echoTaps1086.has(key1086))
        return echoTaps1086.get(key1086);
      if(typeof currentUser==='undefined'||!currentUser){
        if(typeof toast==='function')
          toast('برای نبرد پژواک باید آنلاین و وارد حساب باشی.');
        return Promise.resolve(null)}
      if(name==='etranom_v206_create'&&args&&
         typeof S!=='undefined'&&
         Math.max(0,Math.floor(+args.p_wager)||0)>(S.coins||0)){
        if(typeof toast==='function')
          toast('سکه‌ات برای این شرط کافی نیست.');
        return Promise.resolve(null)}
      instantOk1050(ok);
      const rec1062=window.__pending1062&&
        typeof currentUser!=='undefined'&&currentUser?
        window.__pending1062.add({kind:'echo',fn:name,
          args,ok}).id:null;
      const run=()=>{
        if(rec1062)window.__pending1062Next=
          {kind:'echo',id:rec1062};
        return prevEcho1050(name,args,null)}; /* v1086 */
      const p=echoChain1050.then(run,run);
      echoChain1050=p.catch(()=>{});
      echoTaps1086.set(key1086,p);
      const done1086=()=>{if(echoTaps1086.get(key1086)===p)
        echoTaps1086.delete(key1086)};
      p.then(done1086,done1086);
      return p;
    };
    if(window.__pending1062)
      window.__pending1062.register('echo',rec=>{
        if(['sending','ambiguous'].includes(rec.state)){
          if(typeof save==='function')save();
          window.__pending1062.remove(rec.id);
          return Promise.resolve(null);
        }
        const run=()=>{
          window.__pending1062Next={kind:'echo',id:rec.id};
          return prevEcho1050(rec.fn,rec.args,null)};
        const p=echoChain1050.then(run,run);
        echoChain1050=p.catch(()=>{});
        return p;
      });
  }
  for(const fn1050 of['adminGrant','adminBan']){
    if(typeof window[fn1050]==='function'){
      const prevAdmin1050=window[fn1050];
      let adminChain1050=Promise.resolve();
      window[fn1050]=function(...a){
        const run=()=>prevAdmin1050(...a);
        const p=adminChain1050.then(run,run);
        adminChain1050=p.catch(()=>{});
        return p;
      };
    }
  }
  normalize1050();
  window.__v1050={
    entryAutoRetry:true,carpenterOwnershipPreserved:true,
    queuedCarpenterChoice:true,saveBackupLocal:true,
    marketSameFrame:true,exactMarketRollback:true,
    silentActionQueues:true,noInProgressToast:true,
    noServerSlowToast:true,quarterObjectCached:true,
    bridges50:true,approvedNew20x5:true,
    cityBuildingsOutside:false,plotsPerDistrict:10,
    extraButton:false,newSql:false,richCityV291Applied:false};
  window.__v1057={keepaliveThroughWrappers1057:true,keepaliveStartsImmediately1057:true,parallelKeepaliveFlight1057:true,accountPendingDirectSaveBlocked1057:true,claimWaitsAccount1057:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1057:true};
  window.__v1058={carpenterPlanSurvivesClaimFlushRetry1058:true,claimPendingThroughFlushRetry1058:true,claimTransientRetryKeepsPlan1058:true,houseRollbackNoResurrect1058:true,realFlushWaitsSave1058:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1058:true};
  window.__v1062={durableConfirm1062:true,pendingJournal1062:true,unsentResumeSendsOnce1062:true,ambiguousResumeReconciles1062:true,houseDeliverRemaining1062:true,marketResumeNoDoubleDeduct1062:true,accountBoundJournal1062:true,freshStartClearsJournal1062:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1062:true};
  window.__v1064={crossTabConfirmLease1064:true,perRecordPendingJournal1064:true,crossTabClaimLease1064:true,coinsOnce1064:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1064:true};
  window.__v1065={crossTabSaveAdopt1065:true,staleTabNeverClobbers1065:true,cloudConflictNewerServerWins1065:true,coinsOnce1065:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1065:true};window.__v1066={backupNeverResurrects1066:true,backupNeverGoesBackwards1066:true,monotonicSaveStamp1066:true,coinsOnce1066:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1066:true};window.__v1067={servedNewerBuildAccepted1067:true,badgeHonest1067:true,liveSessionEntersNoLocalHero1067:true,authErrorNeverEmptyAccount1067:true,coinsOnce1067:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1067:true};window.__v1068={exactProjectSessionOnly1068:true,foreignSessionNeverEnters1068:true,directTokenAccountBound1068:true,coinsOnce1068:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1068:true};window.__v1069={crossTabRefreshSingleSender1069:true,lateRefreshNeverClobbers1069:true,refreshAccountBound1069:true,sdkAutoRefreshOff1069:true,coinsOnce1069:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1069:true};window.__v1071={instantTapBlockedDuringAccountTransition1071:true,confirmRpcPausedDuringTransition1071:true,pendingResumePausedDuringTransition1071:true,coinsOnce1071:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1071:true};window.__v1072={crossTabAccountTransitionLease1072:true,staleTabTapBlocked1072:true,transitionLeaseAccountBound1072:true,coinsOnce1072:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1072:true};window.__v1070={signOutWithoutSdk1070:true,crossTabSignOut1070:true,sessionRemovedAccountBound1070:true,coinsOnce1070:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1070:true};
  window.__v1063={marketRollbackOwnOutcome1063:true,unrelatedToastNeverRollsMarket1063:true,marketResumeQueued1063:true,echoResumeQueued1063:true,coinsOnce1063:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1063:true};
  window.__v1061={ambiguousNeverResends1061:true,notSentSafeRetry1061:true,reconcileReadOnly1061:true,coinsOnce1061:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1061:true};
  window.__v1060={instantConfirmNeverAbandons1060:true,houseConfirmNeverAbandons1060:true,marketEchoConfirmNeverAbandons1060:true,lateReplyMergesPendingProgress1060:true,transientNeverRollsBack1060:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1060:true};
  window.__v1059={claimSuccessKeepsPendingProgress1059:true,claimRetryDeductsCurrent1059:true,resumePreTapDeductsOnce1059:true,instantRollbackDelta1059:true,marketRollbackDelta1059:true,progressDuringConfirmSurvives1059:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1059:true};
  window.__v1056={entryRetryNeverExpires1056:true,refreshRearm1056:true,accountRetryNeverExpires1056:true,authRetryRearm1056:true,pendingClaimWatcher1056:true,pendingClaimRestoresPlot1056:true,freshStartClearsBackup1056:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1056:true};
  window.__v1055={claimConfirmNeverAbandons1055:true,carpenterWaitTimer1055:true,duplicateConfirmShared1055:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1055:true};
  window.__v1054={unreadableBodyTransient1054:true,signInBodyRetry1054:true,accountBodyNotEmpty1054:true,cloudSaveBodyNotSuccess1054:true,instantConfirmBodyNotSuccess1054:true,claimBodyNotSuccess1054:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1054:true};
  window.__v1053={bodyDeadline1053:true,signInBodyBounded1053:true,cloudSaveBodyBounded1053:true,sdkActionBodyBounded1053:true,singleSequentialSignIn1052:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1053:true};
  window.__v1052={singleSequentialSignIn1052:true,authDeadline1052:true,rateLimitTransient1052:true,calmAuthRetry1052:true,authFormFpsStable:true,entryAutoRetry:true,
    bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,
    extraButton:false,newSql:false,richCityV291Applied:false};
  if(window.__instantActions1045)
    Object.assign(window.__instantActions1045,
      {v1050:true,marketSameFrame1050:true,
       carpenterOwnership1050:true,v1052:true,v1053:true,bodyDeadline1053:true,
       v1054:true,unreadableBodyTransient1054:true});
})();

/* v1072 cross-tab account-transition lease: v1071 guarded
   only the tab that started fresh-start/sign-out. Another
   tab of the same account could still tap a plot/market/
   carpenter purchase during that drain and land it after
   the delete or after the session was gone. The transition
   now publishes a short account-bound lease; every tab
   checks it before an instant tap, a confirm RPC or a
   pending resume. A failed transition clears it at once;
   a successful one leaves it briefly so stale tabs stay
   blocked until they reload/switch account. Silent. */
(function(){
  const KEY1072='etranom-account-transition-1072';
  const tab1072='t'+Math.random().toString(36).slice(2)+
    Date.now().toString(36);
  const uid1072=()=>{try{return typeof currentUser!=='undefined'&&
    currentUser?currentUser.id:null}catch(e){return null}};
  const read1072=()=>{try{
      if(typeof localStorage==='undefined')return null;
      const v=JSON.parse(localStorage.getItem(KEY1072)||'null');
      return v&&v.until>Date.now()?v:null;
    }catch(e){return null}};
  const write1072=(kind,uid,ms)=>{try{
      if(typeof localStorage!=='undefined')
        localStorage.setItem(KEY1072,JSON.stringify(
          {kind,uid,owner:tab1072,until:Date.now()+ms}));
    }catch(e){}};
  const clear1072=()=>{try{
      const v=read1072();
      if(v&&v.owner===tab1072&&
         typeof localStorage!=='undefined')
        localStorage.removeItem(KEY1072);
    }catch(e){}};
  window.__accountTransitionActive1072=function(){
    const v=read1072();if(!v)return false;
    const uid=uid1072();
    return !uid||!v.uid||v.uid===uid;
  };
  const ENTRY1072=['claimPlot','mktRpc','echoRpc','sendMail',
    'claimMail','wbStrike','wbClaim','chooseHouseType253',
    'deliverHouseMats253','buildHouseStage253',
    'cancelHouseBuild962','houseRpc255','outsideRpc',
    'ashHomeAct','guildHallAct','adminGrant','adminBan'];
  for(const name1072 of ENTRY1072){
    if(typeof window[name1072]!=='function')continue;
    const prev1072=window[name1072];
    window[name1072]=function(...a1072){
      if(window.__accountTransition1071||
         window.__etranomFreshStart||
         window.__accountTransitionActive1072()){
        /* v1145 a plot-buy tap during another tab's short
           account-transition lease was silently dropped and
           never registered: hold this one tap and land it
           by itself when the lease clears */
        if(name1072==='claimPlot'&&
           !window.__etranomFreshStart&&
           !window.__claimQueued1145){
          window.__claimQueued1145=true;
          const uid1145=uid1072();
          if(typeof toast==='function')
            toast('🏡 خرید قطعه نگه داشته شد؛ چند ثانیه دیگر خودش ثبت می‌شود.');
          let tries1145=0;
          const retry1145=()=>{
            if(window.__etranomFreshStart||
               (uid1145&&uid1072()!==uid1145)){
              window.__claimQueued1145=false;return}
            if(window.__accountTransition1071||
               window.__accountTransitionActive1072()){
              if(++tries1145<40)
                setTimeout(retry1145,1000);
              else window.__claimQueued1145=false;
              return}
            window.__claimQueued1145=false;
            prev1072(...a1072);
          };
          setTimeout(retry1145,1000);
        }
        return Promise.resolve(null);
      }
      return prev1072(...a1072);
    };
  }
  for(const [name1072,kind1072] of
      [['doResetSave','fresh'],['signOutAccount','signout']]){
    if(typeof window[name1072]!=='function')continue;
    const prev1072=window[name1072];
    window[name1072]=async function(...a1072){
      if(window.__accountTransition1071&&window.__accountTransitionActive1072&&!window.__accountTransitionActive1072())window.__accountTransition1071=null; /* v1428 fresh1428 landed signout left transition flag set forever, fresh delete returned null with panel on confirm; expired lease clears flag */
      if(window.__accountTransition1071){
        /* v1286 live fresh-start failed silently root: a stale/
           running transition lease returned null with no message,
           so the deliberate double-confirm delete looked broken.
           Say exactly what is happening; a queued fresh start
           lands by itself when the lease clears, same account. */
        if(kind1072==='fresh'&&typeof toast==='function')
          toast('حذف در حال انجام است؛ صبر کن.');
        return null}
      const other1072=read1072();
      if(other1072&&other1072.owner!==tab1072&&
         window.__accountTransitionActive1072()){
        if(kind1072==='fresh'&&!window.__freshQueued1286){
          window.__freshQueued1286=true;
          const uidQ1286=uid1072();let triesQ1286=0;
          if(typeof toast==='function')
            toast('شروع تازه نگه داشته شد؛ چند ثانیه دیگر خودش انجام می‌شود.');
          const retryQ1286=()=>{
            if(uidQ1286&&uid1072()!==uidQ1286){
              window.__freshQueued1286=false;return}
            if(window.__accountTransition1071||
               window.__accountTransitionActive1072()){
              if(++triesQ1286<160)setTimeout(retryQ1286,250); /* v1428 queue outlives lease */ /* v1293 queued fresh lands fast when lease clears */
              else{window.__freshQueued1286=false;
                if(typeof toast==='function')
                  toast('حذف انجام نشد؛ دوباره «شروع تازه» را بزن.')}
              return}
            window.__freshQueued1286=false;
            window.doResetSave()};
          setTimeout(retryQ1286,250)}
        return null} /* another tab is already transitioning */
      const uid1072b=uid1072();
      window.__accountTransition1071=kind1072;
      write1072(kind1072,uid1072b,20000);
      const beat1072=typeof setInterval==='function'?
        setInterval(()=>write1072(kind1072,uid1072b,20000),5000):
        null;
      try{return await prev1072(...a1072)}
      finally{
        if(beat1072)clearInterval(beat1072);
        const landed1072=window.__etranomFreshStart||
          (kind1072==='signout'&&
           (typeof currentUser==='undefined'||!currentUser));
        if(!landed1072){
          window.__accountTransition1071=null;
          clear1072();
        }else write1072(kind1072,uid1072b,3000); /* v1428 fresh1428 disposable harness root: landed signout lease held 30s, fresh-start queue gave up at 20s so delete never ran after signout+login; landed lease now 3s */
      }
    };
  }
  window.__accountTransitionGuard1072={
    crossTabAccountTransitionLease:true,
    staleTabTapBlocked:true,transitionLeaseAccountBound:true,
    silentBlock:true,extraButton:false,newSql:false};
})();

/* v1073 cross-tab fresh-start save invalidation: v1072
   blocked instant taps in a stale tab, but its ordinary
   save still ran. After fresh start deleted the hero in
   one tab, another tab holding the old hero in memory
   could walk, hide or close and write it straight back
   locally and to the cloud (the cloud conflict retry
   then re-inserted the deleted row). Fresh start now
   publishes an account-bound invalidation before reload;
   any tab booted before it is stale: its local/backup/
   cloud saves and mirror syncs are silently blocked and
   it reloads into hero creation. The reloaded tab boots
   after the record, so the new hero saves normally. A
   transition lease from another tab also blocks saves;
   the sign-out owner's own final save still runs. */
(function(){
  const FRESH1073='etranom-fresh-start-1073';
  const LEASE1073='etranom-account-transition-1072';
  const boot1073=Date.now();
  const uid1073=()=>{try{
      if(typeof currentUser!=='undefined'&&currentUser)
        return currentUser.id;
      if(typeof S!=='undefined'&&S&&S.posUser)
        return S.posUser;
    }catch(e){}return null};
  const read1073=key=>{try{
      if(typeof localStorage==='undefined')return null;
      return JSON.parse(localStorage.getItem(key)||'null');
    }catch(e){return null}};
  const staleFresh1073=()=>{
    const v=read1073(FRESH1073),uid=uid1073();
    return !!(v&&uid&&v.uid===uid&&v.at>boot1073);
  };
  let invalidated1073=false;
  const invalidate1073=()=>{
    if(invalidated1073||!staleFresh1073())return false;
    invalidated1073=true;
    window.__etranomFreshStart=true;
    try{if(typeof cloudSaveTimer!=='undefined'&&cloudSaveTimer)
      clearTimeout(cloudSaveTimer)}catch(e){}
    try{if(typeof location!=='undefined'&&location.reload)
      location.reload()}catch(e){}
    return true;
  };
  const saveBlocked1073=()=>{
    if(window.__etranomFreshStart)return true;
    if(staleFresh1073()){invalidate1073();return true}
    const v=read1073(LEASE1073);
    if(!v||!(v.until>Date.now()))return false;
    const uid=uid1073();
    if(v.uid&&uid&&v.uid!==uid)return false;
    /* Own sign-out must still take its final save; own
       fresh start must not save the hero being deleted;
       any other lease belongs to another tab. */
    if(window.__accountTransition1071==='signout')
      return false;
    return true;
  };
  for(const name1073 of ['save','flushLocalSave1046',
      'writeBackup1066','scheduleCloudSave']){
    if(typeof window[name1073]!=='function')continue;
    const prev1073=window[name1073];
    window[name1073]=function(...a1073){
      if(saveBlocked1073())return undefined;
      return prev1073(...a1073);
    };
  }
  for(const name1073 of ['saveCloudNow','wearSync',
      'companionSync','missionSync','deepSync','achSync',
      'claimPlot','mktRpc','echoRpc','sendMail','claimMail',
      'wbStrike','wbClaim','chooseHouseType253',
      'deliverHouseMats253','buildHouseStage253',
      'cancelHouseBuild962','houseRpc255','outsideRpc',
      'ashHomeAct','guildHallAct','adminGrant','adminBan']){
    if(typeof window[name1073]!=='function')continue;
    const prev1073=window[name1073];
    window[name1073]=function(...a1073){
      if(saveBlocked1073()&&
         (name1073==='saveCloudNow'||
          name1073.endsWith('Sync')||
          staleFresh1073()||
          window.__etranomFreshStart))
        return Promise.resolve(null);
      return prev1073(...a1073);
    };
  }
  if(typeof addEventListener==='function'){
    addEventListener('storage',e1073=>{
      if(e1073&&e1073.key===FRESH1073)invalidate1073();
    });
    const recheck1073=()=>{
      if(invalidate1073())return;
      /* Progress made while another tab's transition
         lease blocked saving is still dirty; flush the
         latest snapshot once the lease is gone. */
      try{if(typeof saveDirty1046!=='undefined'&&
             saveDirty1046&&typeof save==='function'&&
             !saveBlocked1073())save()}catch(e){}
    };
    addEventListener('focus',recheck1073);
    addEventListener('pageshow',recheck1073);
  }
  if(typeof document!=='undefined'&&document.addEventListener)
    document.addEventListener('visibilitychange',()=>{
      if(!document.hidden)invalidate1073();
    });
  window.__v1073={
    crossTabFreshStartInvalidatesStaleSave1073:true,
    deletedSaveConflictNeverReinserts1073:true,
    staleTabSaveBlockedDuringTransition1073:true,
    signOutFinalSaveKept1073:true,coinsOnce1073:true,
    bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,
    extraButton:false,newSql:false,richCityV291Applied:false,
    v1073:true};
  window.__freshStartSaveGuard1073={
    crossTabFreshStartInvalidatesStaleSave:true,
    staleTabSaveBlockedDuringTransition:true,
    signOutFinalSaveKept:true,silentBlock:true,
    extraButton:false,newSql:false};
})();

/* v1074 marker (guard lives in the instant layer above) */
window.__v1074={
  staleTabPendingResumeBlocked1074:true,
  staleTabClaimConfirmStopped1074:true,
  journalNeverResurrectsAfterFreshStart1074:true,
  coinsOnce1074:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1074:true};


/* v1075 marker (active fresh-start fix lives in the
   audit-fixes layer that actually overrides doResetSave) */
window.__v1075={
  activeFreshStartDirectWithoutSdk1075:true,
  freshStartPublishesInvalidation1075:true,
  freshStartClearsBackupPending1075:true,
  freshStartFailureKeepsHero1075:true,
  coinsOnce1075:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1075:true};

/* v1076 marker (drain-chain restore lives in index+audit;
   same-tab second-transition block in the v1072 wrapper) */
window.__v1076={
  freshStartDrainChainRestored1076:true,
  inFlightWritesDrainBeforeDelete1076:true,
  presenceStoppedBeforeDelete1076:true,
  secondTransitionSameTabBlocked1076:true,
  coinsOnce1076:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1076:true};

/* v1077 fresh-start pending outcome guard: if the page was
   closed/reloaded while an ambiguous delete reply was being
   reconciled, the durable pending record blocks saves/taps
   for that account on the next boot and read-only core-row
   checks settle it: both core rows gone (or a hero created
   after the pending record) clears the old local hero and
   reloads; both rows present proves the delete never landed,
   clears the record and resumes saving. A live transition
   lease from another tab is waited out first, so this guard
   never unblocks a delete still running elsewhere. */
(function(){
  const KEY1077='etranom-fresh-start-pending-1077';
  const LEASE1077='etranom-account-transition-1072';
  const read1077=key=>{try{
      if(typeof localStorage==='undefined')return null;
      return JSON.parse(localStorage.getItem(key)||'null');
    }catch(e){return null}};
  const rec1077=read1077(KEY1077);
  if(!rec1077||!rec1077.uid)return;
  const uid1077=()=>{try{
      if(typeof currentUser!=='undefined'&&currentUser)
        return currentUser.id;
      if(typeof cachedSession1030==='function'){
        const ses1077=cachedSession1030();
        if(ses1077&&ses1077.user)return ses1077.user.id;
      }
      if(typeof S!=='undefined'&&S&&S.posUser)
        return S.posUser;
    }catch(e){}return null};
  if(uid1077()!==rec1077.uid)return;
  window.__etranomFreshStart=true;
  let done1077=false;
  const clearRecord1077=()=>{try{
      const v1077=read1077(KEY1077);
      if(!v1077||(v1077.uid===rec1077.uid&&
         v1077.at===rec1077.at))
        localStorage.removeItem(KEY1077);
    }catch(e){}};
  const finishGone1077=()=>{
    if(done1077)return;done1077=true;
    try{
      localStorage.setItem('etranom-fresh-start-1073',
        JSON.stringify({uid:rec1077.uid,at:Date.now()}));
      clearRecord1077();
      localStorage.removeItem('etranom-ashcity-v118');
      localStorage.removeItem(
        'etranom-ashcity-v118-backup1050');
      localStorage.removeItem('etranom-simple-v1');
      localStorage.removeItem('etranom-pending-claim-1044');
      localStorage.removeItem('etranom-pending-confirm-1062');
      for(let i1077=localStorage.length-1;i1077>=0;i1077--){
        const k1077=localStorage.key(i1077);
        if(k1077&&k1077.startsWith(
          'etranom-pending-confirm-1064:'))
          localStorage.removeItem(k1077);
      }
    }catch(e){}
    window.__instantPending1044=0;
    try{if(typeof location!=='undefined'&&location.reload)
      location.reload()}catch(e){}
  };
  const finishPresent1077=()=>{
    if(done1077)return;done1077=true;
    clearRecord1077();
    window.__etranomFreshStart=false;
    try{if(typeof save==='function')save()}catch(e){}
  };
  const coreState1077=async()=>{
    let profile1077=null,save1077=null;
    if(typeof directRows1038==='function'){
      const rows1077=await Promise.all([
        directRows1038('player_profiles',
          'user_id,display_name,hero_created_at,player_level,player_class',rec1077.uid),
        directRows1038('game_saves','user_id,updated_at',
          rec1077.uid)]);
      profile1077=rows1077[0].data;
      save1077=rows1077[1].data;
    }else if(typeof supabase!=='undefined'&&supabase&&
        supabase.from){
      const rows1077=await Promise.all([
        supabase.from('player_profiles')
          .select('user_id,display_name,hero_created_at,player_level,player_class')
          .eq('user_id',rec1077.uid).maybeSingle(),
        supabase.from('game_saves').select('user_id,updated_at')
          .eq('user_id',rec1077.uid).maybeSingle()]);
      if(rows1077[0].error)throw rows1077[0].error;
      if(rows1077[1].error)throw rows1077[1].error;
      profile1077=rows1077[0].data;
      save1077=rows1077[1].data;
    }else throw new Error('session token missing');
    const created1077=profile1077&&
      profile1077.hero_created_at?
      Date.parse(profile1077.hero_created_at):0;
    /* v1078: identity over clocks (see index doResetSave).
       A new hero made after the delete landed must never be
       read as the old hero still present, however skewed
       this device's clock is against the server. */
    const name1078=profile1077&&profile1077.display_name?
      String(profile1077.display_name).trim().toLowerCase():'';
    const cls1078=profile1077&&
      typeof classIdFromValue==='function'?
      classIdFromValue(profile1077.player_class):'';
    const newHero1078=!!profile1077&&(
      (rec1077.heroName&&name1078&&
       name1078!==String(rec1077.heroName).trim().toLowerCase())||
      (isFinite(rec1077.heroLevel)&&
       isFinite(profile1077.player_level)&&
       profile1077.player_level<rec1077.heroLevel)||
      (cls1078&&rec1077.heroClass&&cls1078!==rec1077.heroClass));
    /* v1079: server creation stamp captured before the delete
       (see index doResetSave). A different or missing stamp is
       a different hero even with the same name/class/level. */
    const stamp1079=rec1077.heroCreatedAt?
      Date.parse(rec1077.heroCreatedAt):0;
    const replaced1079=!!profile1077&&!!stamp1079&&
      created1077!==stamp1079;
    if((!profile1077&&!save1077)||newHero1078||replaced1079||
       created1077>(rec1077.at||0)+1000)return 'gone';
    if(profile1077&&save1077)return 'present';
    return 'unknown';
  };
  const run1077=async(attempt1077)=>{
    if(done1077)return;
    if(uid1077()!==rec1077.uid){
      window.__etranomFreshStart=false;return;
    }
    const lease1077=read1077(LEASE1077);
    if(lease1077&&lease1077.uid===rec1077.uid&&
       lease1077.until>Date.now()){
      setTimeout(()=>run1077(attempt1077),1000);return;
    }
    try{
      const state1077=await coreState1077();
      if(state1077==='gone'){finishGone1077();return}
      if(state1077==='present'){finishPresent1077();return}
      throw new Error('fresh start outcome unknown');
    }catch(e1077){
      if(/session|jwt|\b401\b|unauthorized/i.test(
           String(e1077&&e1077.message||e1077||''))&&
         window.__etranomRefresh1030)
        await window.__etranomRefresh1030().catch(()=>false);
      const delay1077=[1000,2500,5000,10000,20000,45000,60000]
        [Math.min(attempt1077,6)];
      setTimeout(()=>run1077(attempt1077+1),delay1077);
    }
  };
  run1077(0);
  window.__freshStartPendingGuard1077={
    pendingBlocksSaveAndTap:true,
    coreRowsReconcileReadOnly:true,
    transitionLeaseWaitedOut:true,
    otherAccountNeverBlocked:true,
    extraButton:false,newSql:false};
})();

window.__v1078={
  freshStartReconcileByHeroIdentity1078:true,
  newHeroNeverDeletedByRetry1078:true,
  clockSkewSafeFreshStart1078:true,
  coinsOnce1078:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1078:true};
window.__v1077={
  ambiguousFreshStartReconciled1077:true,
  unknownFreshStartKeepsSaveBlocked1077:true,
  freshStartPendingSurvivesReload1077:true,
  unknownFreshStartPresenceStopped1077:true,
  coinsOnce1077:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1077:true};
window.__v1079={
  freshStartReconcileByServerHeroStamp1079:true,
  sameIdentityNewHeroNeverDeleted1079:true,
  fallbackCreateStampsHero1079:true,
  coinsOnce1079:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1079:true};
window.__v1080={
  heroStampPersistedInSave1080:true,
  busyCaptureReadStillStampSafe1080:true,
  accountReadRefreshesHeroStamp1080:true,
  createHeroPersistsStamp1080:true,
  coinsOnce1080:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1080:true};
window.__v1081={
  profileStampWinsOverStaleCloud1081:true,
  emptySaveStampNeverErases1081:true,
  basicProfileReadKeepsStamp1081:true,
  stampCaptureRetriesBeforeDelete1081:true,
  rpcCreateStampCaptureRetries1081:true,
  coinsOnce1081:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1081:true};
window.__v1082={
  stampLessProfileKeepsKnownStamp1082:true,
  emptyGuardNeverErasesStamp1082:true,
  createdHeroOwnsStampGuard1082:true,
  pendingCreateBlocksStaleSaveStamp1082:true,
  freshStartClearsStampGuard1082:true,
  coinsOnce1082:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1082:true};
window.__v1083={
  stampLessProfileOtherHeroClearsStamp1083:true,
  stampCaptureGenerationBound1083:true,
  lateCaptureNeverStampsRecreatedHero1083:true,
  pendingGuardLiftsWhenStampLands1083:true,
  coinsOnce1083:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1083:true};
window.__v1084={
  stampLessLowerLevelHeroClearsStamp1084:true,
  stampIdentityMustBePresent1084:true,
  sameNameClassLowerLevelNeverInheritsStamp1084:true,
  coinsOnce1084:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1084:true};
window.__v1085={
  marketEchoProgressToastNeverOverwritesInstant1085:true,
  noInProgressToastVariants1085:true,
  instantSuccessToastStays1085:true,
  coinsOnce1085:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1085:true};
window.__v1086={
  instantSuccessOnlyWhenPossible1086:true,
  confirmNeverRepeatsInstantSuccess1086:true,
  exactDoubleTapJoinsOneConfirm1086:true,
  insufficientMarketAnswersInstantly1086:true,
  coinsOnce1086:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1086:true};
window.__v1087={
  instantSuccessOnlyWhenPossible1087:true,
  ashHomeGuildImpossibleTapAnswersInstantly1087:true,
  noSessionNeverToastsSuccess1087:true,
  coinsOnce1087:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1087:true};
window.__v1089={
  exactDoubleTapOnceLocalPurchases1089:true,
  npcServiceMountForgeCompanionDoubleTapOnce1089:true,
  sellNamedOneKeyedByItemNotIndex1089:true,
  realRepeatAfterWindowStillInstant1089:true,
  coinsOnce1089:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1089:true};
window.__v1090={
  exactDoubleTapOnceBattleConsumableCraft1090:true,
  battleTurnPotionManaOnce1090:true,
  hudPotionInteractCaptureGuard1090:true,
  friendToggleNotUndone1090:true,
  realRepeatAfterWindowStillInstant1090:true,
  coinsOnce1090:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1090:true};
window.__v1091={
  exactDoubleTapOnceChoicesClaimsQuests1091:true,
  successToastNotOverwrittenBySecondTap1091:true,
  nextPendingChoiceNeverConsumed1091:true,
  shiftedIndexOnePerWindow1091:true,
  socialInviteOnce1091:true,
  settingsToggleNotUndone1091:true,
  realRepeatAfterWindowStillInstant1091:true,
  coinsOnce1091:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1091:true};
window.__v1092={
  confirmFlowNeverBlownThrough1092:true,
  freshStartEachStepDeliberateTap1092:true,
  adminGrantBanConfirmDeliberate1092:true,
  chatSecondTapSilent1092:true,
  echoLogShiftedIndexOnePerWindow1092:true,
  diagOneServerRead1092:true,
  realRepeatAfterWindowStillInstant1092:true,
  coinsOnce1092:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1092:true};
window.__v1093={
  cancelBuildConfirmNeverBlownThrough1093:true,
  cancelSecondTapDeliberateOnly1093:true,
  cancelArmLabelReallyShows1093:true,
  cancelRefundKept1093:true,
  coinsOnce1093:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1093:true};
window.__v1094={
  cancelArmBoundToExactBuild1094:true,
  changedStageOrDeliveredRearms1094:true,
  newBuildNeverCancelledByOldArm1094:true,
  cancelLabelOnlyForArmedBuild1094:true,
  cancelRefundKept1094:true,
  coinsOnce1094:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1094:true};
window.__v1095={
  ashHomeMoveShiftedRowOnce1095:true,
  feedNamedNextCheapestOnce1095:true,
  guildNamedNextCheapestOnce1095:true,
  realRepeatAfterWindowStillInstant1095:true,
  coinsOnce1095:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1095:true};
window.__v1143={groundLayersIsolated1143:true,brokenTextureNeverThrows1143:true,canalCobbleUnconditional1143:true,faultExactOldGround1143:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,skyIslandApplied:false,v1143:true};window.__v1142={drawPathExactV1128_1142:true,identityKept1142:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,skyIslandApplied:false,v1142:true};window.__v1140={flatGreenRootFixed1140:true,noEarlyDecode1140:true,brokenPlateNoTexture1140:true,fillTexNeverThrows1140:true,faultNeverPropagates1140:true,entitiesAfterGround1140:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,skyIslandApplied:false,v1140:true};window.__v1139={restoredPreviousGround1139:true,meadowOverlayDeleted1139:true,districtTexture88_1139:true,canalBlueFirst1139:true,cobbleWarmOpaque1139:true,faultFramePreviousGround1139:true,texturesDecodeBoot1139:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,skyIslandApplied:false,v1139:true};window.__v1131={stampDirectDrawImage1131:true,noPatternStamp1131:true,stampLastOverMeadow1131:true,faultFrameStamp1131:true,groundFaultCounted1131:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1131:true};window.__v1130={richGroundPrimary1130:true,grassStamp512_1130:true,districtPalette1130:true,textureOverlay28_1130:true,neverFlatGreen1130:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1130:true};window.__v1129={richGroundFirstFrame1129:true,grassStampFallback1129:true,neverFlatGreen1129:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1129:true};window.__v1128={heroIdentityOneSheet1128:true,paintedFramesOnlyPaintedSheet1128:true,gatePostSolid1128:true,signPostsSolid1128:true,sweepSolidRunCap1128:true,grassBladeVariation1128:true,tapStepFirmer1128:true,footShadowFirm1128:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1128:true};window.__v1127={outsideBatchChunks1127:true,prefetchMacrotask1127:true,queueNoIdleStarve1127:true,cheapRoadPainter1127:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1127:true};window.__v1121={perfEmaAdapt1121:true,sharpBudget1121:true,walkingAvgRecovers1121:true,dropSustainedOnly1121:true,exactChunkUpgradeIdle1121:true,prefetchIdle5_1121:true,prefetchStaleEvict1121:true,platesExactOrHide1118:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1121:true};window.__v1120={blurVariantReverted1120:true,fullPieces1120:true,houseVariant70_1120:true,chunkIdleOnly1120:true,prefetchBudgetCap1120:true,groundFullSize1120:true,perfFloor45_1120:true,platesExactOrHide1118:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1120:true};window.__v1119={lowPieceVariant1119:true,fenceBridgeJoinPropLow1119:true,chunkQueueIdle1119:true,chunkCachePixelBudget1119:true,prefetchNoBusyFrame1119:true,platesExactOrHide1118:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1119:true};window.__v1118={bodyPlateExactOrHide1118:true,bodyPlateNearestFirst1118:true,labelBoxZoomScaled1118:true,flushNeverClampShiftsBody1118:true,npcHeadAnchorPerRow1118:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1118:true};window.__v1117={bodyPlatePriority1117:true,bannerDefersToBody1117:true,bannerShiftsOrHides1117:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1117:true};window.__v1116={npcPlateOnMeasuredHead1116:true,bodyPlateGluedOrHidden1116:true,bodyPlateStackCap1116:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1116:true};window.__v1115={minimapTextReadable1115:true,minimapTagPlate1115:true,minimapImportantTagsFirst1115:true,minimapTitleBigger1115:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1115:true};window.__v1114={entryPrewarm1114:true,outsidePlatesWarmAtBoot1114:true,chunkBuildStagger1114:true,oneChunkBuildPerFrame1114:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1114:true};window.__v1113={roadWashRoot1113:true,roadBaseWarm1113:true,roadTextureAlpha1113:true,cobblesOpaque1113:true,jointsDarkWide1113:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1113:true};window.__v1112={roadCobbleContrast1112:true,roadJointStrong1112:true,roadPebblesBig1112:true,roadDetailBaked1111:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1112:true};window.__v1111={roadCobbleDetail1111:true,roadTwoToneWorn1111:true,roadPebbles1111:true,roadDetailBaked1111:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1111:true};window.__v1110={groundDetailVisible1110:true,groundPatchesTwoTone1110:true,groundTuftsSpeckles1110:true,heroPlateSeatedOnHead1110:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1110:true};window.__v1109={thresholdRingStrictEllipse1109:true,noRingSouthOfFeet1109:true,heroPlateNoFlushClamp1109:true,interactRangeUnchanged1109:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1109:true};window.__v1108={thresholdRingEllipseFeetInside1108:true,noStandaloneRingBesideBody1108:true,heroPlateGluedWhileMoving1108:true,heroPlateNoViewportClamp1108:true,interactRangeUnchanged1108:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1108:true};
window.__v1107={thresholdRingFeetInside1107:true,noDetachedGoldRing1107:true,heroPlateOneAnchor1107:true,bodyRingNameSameFrame1107:true,interactRangeUnchanged1107:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1107:true};
window.__v1106={thresholdRingOnlyAtEntrance1106:true,noDetachedRoadRing1106:true,destinationMarkerDot1106:true,interactRangeUnchanged1106:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1106:true};
window.__v1105={labelSafeBand1105:true,bannerNeverOverHud1105:true,npcPlatesShareLabelStack1105:true,labelCollisionAfterClamp1105:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1105:true};
window.__v1104={propSpriteFullBody1104:true,propFeetOnGround1104:true,blackOvalRootFixed1104:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1104:true};
window.__v1103={actDispatchNeverPresetsTapKey1103:true,wrappedInteractOwnsTapKey1103:true,pointerClickInlineExactlyOnce1103:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1103:true};
window.__v1102={actClickCaptureDispatchesInteract1102:true,potClickCaptureDispatchesDrink1102:true,actInlineOnclick1102:true,pointerAndClickShareOneTap1102:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1102:true};
window.__v1101={actPointerDownDispatchesInteract1101:true,potPointerDownDispatchesDrink1101:true,actLabelCacheNeverDetached1101:true,clickAfterPointerDownSuppressed1101:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1101:true};
window.__v1100={actButtonDispatchesCurrentInteract1100:true,potButtonDispatchesCurrentDrink1100:true,joystickKnobStaysInsideRing1100:true,plotInteractRangeCoversYard1100:true,heroNameOnceBehindBuilding1100:true,bridges50:true,approvedNew20x5:true,plotsPerDistrict:10,extraButton:false,newSql:false,richCityV291Applied:false,v1100:true};
window.__v1096={
  claimNeverBlowsThroughToCarpenterChoice1096:true,
  chooseNeverBlowsThroughToDeliver1096:true,
  deliverNeverBlowsThroughToBuild1096:true,
  buildNeverArmsCancel1096:true,
  deliberateNextStepAfterWindowStillInstant1096:true,
  coinsOnce1096:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1096:true};
window.__v1088={
  exactDoubleTapJoinsOneInstantAction1088:true,
  homeGuildMailBossHouseDoubleTapOnce1088:true,
  realRepeatAfterWindowStillInstant1088:true,
  cancelSecondTapKept1088:true,
  coinsOnce1088:true,bridges50:true,approvedNew20x5:true,
  plotsPerDistrict:10,extraButton:false,newSql:false,
  richCityV291Applied:false,v1088:true};

/* v1175 Dara carpenter + Mehra architect exact dialogue/panels.
   Audit roots: Dara list was titled generic carpenter and showed
   only stage-1 materials for the 20 houses; Mehra showed stage
   materials but no delivered/bag amounts, timer, builder or
   cancel refund, and called a completed house "no active plan";
   Dara with an active build jumped straight to the stage panel
   with no dialogue; far-plot route panel was generic workshop
   text. Now both speak in their own voice with the exact plot,
   all five stages' own materials + stage timer for every one
   of the 20 houses (collapsed details, no extra button), live
   delivered/bag/timer/builder/cancel-refund state, completed
   house + exact next upgrade, and compass direction/distance
   to the physical workshop east of the return gate. Choose /
   deliver / build / cancel already apply locally on the tap
   (v1045 instant layer) and confirm behind it; preserved. */
(function(){
  if(window.__v1175)return;
  const WX1175=OUT_W/2+820,WY1175=OUT_H-1080;
  const SEC1175=[60,120,180,300,420];
  const sec1175=(t,s)=>Math.round(SEC1175[s-1]*(1+(Math.max(1,t)-1)*.25));
  const clock1175=v=>{const m=Math.floor(v/60),s=v%60;
    return fa(m)+':'+(s<10?'۰':'')+fa(s)};
  const mats1175=(t,s)=>houseStageMats(t,s)
    .map(m=>m.name+' '+fa(m.n)).join('، ');
  function route1175(){
    if(typeof hero==='undefined'||scene!=='outside')
      return 'کارگاه شرق دروازهٔ برگشت به شهر خاکستر است، روبه‌روی برج تغییر شغل؛ دارا و مهرا کنار همان کارگاه‌اند.';
    const dx=WX1175-hero.x,dy=WY1175-hero.y;
    const dist1175=Math.round(Math.hypot(dx,dy)/62);
    if(dist1175<=3)return 'همین‌جا کنار کارگاهی؛ دارا سمت چپ ورودی و مهرا سمت راست ورودی ایستاده‌اند.';
    const ns=dy<-180?'شمال':dy>180?'جنوب':'';
    const ew=dx<-180?'غرب':dx>180?'شرق':'';
    const dir1175=(ns&&ew)?ns+'‌'+ew:(ns||ew||'همین نزدیکی');
    return 'کارگاه از اینجا حدود '+fa(dist1175)+' قدم به سمت '+dir1175+
      ' است؛ شرق دروازهٔ برگشت به شهر خاکستر، روبه‌روی برج تغییر شغل. روی نقشهٔ کوچک با برچسب «کارگاه» هم دیده می‌شود.';
  }
  function state1175(){
    const m=typeof myPlot==='function'?myPlot():null;
    const b=m&&typeof houseBuildState253==='function'?
      houseBuildState253():null;
    return{m,b,active:!!(b&&!b.complete&&b.type),
      doneType:m?(m.type||0):0};
  }
  function stageLines1175(t,b){
    let h='';
    for(let s=1;s<=5;s++){
      const st=!b||b.complete?'':s<=b.stage?' — ساخته‌شده':
        s===b.stage+1?' — مرحلهٔ جاری':' — مرحلهٔ بعد';
      h+='<br>مرحلهٔ '+fa(s)+' '+houseStageName253(s)+st+
        ': '+mats1175(t,s)+' — زمان ساخت '+clock1175(sec1175(t,s));
      if(b&&!b.complete&&s===b.stage+1){
        h+='<br>تحویل‌شده و در کوله: '+houseStageMats(t,s).map(mm=>
          mm.name+' '+fa(Math.min(mm.n,(b.delivered||{})[mm.key]||0))+
          '/'+fa(mm.n)+' (کوله '+fa(matHave(mm.key))+')').join('، ');
      }
    }
    return h;
  }
  function live1175(b){
    if(!b||b.complete||!b.type)return'';
    const s=b.stage+1;
    const rem=b.readyAt?Math.max(0,Math.ceil((b.readyAt-Date.now())/1000)):0;
    const refund=houseStageMats(b.type,s).map(mm=>{
      const got=Math.min(mm.n,(b.delivered||{})[mm.key]||0);
      return got>0?mm.name+' '+fa(got):null}).filter(Boolean);
    return IT+'🔨 <b>سازنده:</b> داران، سازندهٔ خانه‌ات، روی قطعه کار می‌کند؛ '+
      (b.readyAt?(rem>0?'مرحلهٔ '+fa(s)+' در حال ساخت است و '+
        clock1175(rem)+' مانده؛ می‌توانی بروی و برگردی.':
        'زمان مرحلهٔ '+fa(s)+' تمام شده و آمادهٔ ثبت روی قطعه است.'):
        'هنوز مواد مرحلهٔ '+fa(s)+' کامل تحویل نشده؛ با تحویل آخرین ماده، سازنده همان لحظه شروع می‌کند.')+
      '<br>🛑 <b>لغو ساخت:</b> از پنل ساخت روی قطعه، با دو ضربهٔ جدا؛ '+
      (refund.length?'مواد تحویل‌شدهٔ همین مرحله کامل برمی‌گردد: '+
        refund.join('، ')+'.':'هنوز ماده‌ای از این مرحله تحویل نشده که برگردد.')+
      ' خانهٔ ساخته‌شدهٔ قبلی سر جایش می‌ماند و سازنده آزاد می‌شود.</div>';
  }
  function catalogue1175(){
    let h=IT+'📐 <b>هر ۲۰ ساختمان، هر پنج مرحله:</b> نام هر ساختمان را باز کن تا مواد دقیق و زمان ساخت هر مرحله‌اش را ببینی.</div>';
    for(let t=1;t<=20;t++){
      h+='<div class="item"><details><summary><b>'+fa(t)+'. '+
        HOUSE_TYPES[t-1]+'</b> — سطح '+fa(houseLevel(t))+
        ' — 🪙 '+fa(houseCost(t))+'</summary>'+
        stageLines1175(t,null)+'</details></div>';
    }
    return h;
  }
  function next1175(doneType){
    if(doneType>=20)return IT+'👑 قصر تاج خاکستر ساخته شده؛ بالاتر از این ساختمان نیست.</div>';
    const t=doneType+1;
    const cost=Math.max(0,houseCost(t)-houseCost(Math.max(doneType,1)));
    return IT+'⬆️ <b>ارتقای بعدی پیش دارا:</b> '+HOUSE_TYPES[t-1]+
      ' — سطح '+fa(houseLevel(t))+' — هزینهٔ ارتقا 🪙 '+fa(cost)+
      stageLines1175(t,null)+'</div>';
  }
  function daraNoPlot1175(){
    openPanel('<h2>🪚 دارا — نجار بیرون شهر</h2>'+
      '<div class="sub">«سلام! من دارا هستم؛ نقشهٔ هر ۲۰ ساختمان پیش من انتخاب می‌شود. اول در یکی از ۱۰ منطقهٔ مسکن، یکی از ۱۰ زمین فعال آن منطقه را بخر؛ بعد برگرد همین‌جا تا نقشه را روی قطعه‌ات ثبت کنم. مواد هر پنج مرحله جداست و تحویل و ساخت روی خود قطعه انجام می‌شود.»</div>'+
      IT+route1175()+'</div>'+catalogue1175()+closeBtn);
  }
  function mehra1175(){
    const{m,b,active,doneType}=state1175();
    let h='<h2>📐 مهرا — معمار بیرون شهر</h2>'+
      '<div class="sub">«من مهرا هستم؛ پنج مرحلهٔ ساخت، مواد جدا و زمان هر مرحله را دقیق بررسی می‌کنم. دارا نقشه را ثبت می‌کند، تو مواد را به قطعه‌ات می‌بری و داران سازنده همان‌جا می‌سازد.»</div>';
    if(!m){
      h+=IT+'هنوز قطعه‌ای نداری؛ اول در یکی از ۱۰ منطقهٔ مسکن قطعه بخر، بعد دارا نقشه را ثبت می‌کند و من مرحله‌ها را بررسی می‌کنم.<br>'+
        route1175()+'</div>'+catalogue1175();
    }else if(active){
      h+=IT+'ساخت <b>'+HOUSE_TYPES[b.type-1]+'</b> در '+
        DISTRICTS[m.district-1][0]+' — قطعه '+plotFa959(m.district,m.plot)+
        '؛ جای ساختمان: <b>'+((b.place||0)<0?'غرب زمین':
          (b.place||0)>0?'شرق زمین':'وسط زمین')+
        '</b>؛ مرحلهٔ ساخته‌شده '+fa(b.stage)+' از ۵.'+
        stageLines1175(b.type,b)+'</div>'+live1175(b);
    }else if(doneType>0){
      h+=IT+'خانهٔ ساخته‌شده‌ات <b>'+HOUSE_TYPES[doneType-1]+
        '</b> در '+DISTRICTS[m.district-1][0]+' — قطعه '+plotFa959(m.district,m.plot)+
        ' است و هر پنج مرحله‌اش کامل شده.</div>'+next1175(doneType);
    }else{
      h+=IT+'قطعه‌ات <b>'+DISTRICTS[m.district-1][0]+' — قطعه '+
        plotFa959(m.district,m.plot)+'</b> است و هنوز نقشه‌ای ثبت نشده؛ کنار همین کارگاه پیش دارا یکی از ۲۰ ساختمان را انتخاب کن.</div>'+
        catalogue1175();
    }
    openPanel(h+closeBtn);
  }
  function dara1175(){
    const{m,b,active}=state1175();
    if(!m)return daraNoPlot1175();
    if(active){
      showHouseBuild253(m.district,m.plot);
      const el=document.getElementById('panel');
      if(el&&!el.innerHTML.includes('دارا — نجار')){
        el.innerHTML=el.innerHTML.replace('</h2>',
          '</h2><div class="sub">🪚 دارا: «نقشهٔ <b>'+
          HOUSE_TYPES[b.type-1]+'</b> ثبت شده؛ مرحلهٔ '+fa(b.stage)+
          ' از ۵ ساخته شده. مواد مرحلهٔ '+fa(b.stage+1)+
          ' را به قطعه‌ات در '+DISTRICTS[m.district-1][0]+
          ' — قطعه '+plotFa959(m.district,m.plot)+' ببر؛ تحویل همان لحظه ذخیره می‌شود و با کامل‌شدن مواد، داران سازنده خودکار شروع می‌کند.»</div>'+
          live1175(b));
      }
      return;
    }
    return showCarpenter(m.district,m.plot);
  }
  if(typeof showCarpenter==='function'){
    const prevCarpenter1175=showCarpenter;
    showCarpenter=function(d,p){
      const r=prevCarpenter1175(d,p);
      const el=document.getElementById('panel');
      if(!el)return r;
      if(el.innerHTML.includes('۲۰ ساختمان')&&
         !el.innerHTML.includes('هر ۲۰ ساختمان، هر پنج مرحله')){
        el.innerHTML=el.innerHTML
          .replace('🪚 نجار بیرون شهر','🪚 دارا — نجار بیرون شهر')
          .replace('</h2>','</h2><div class="sub">«یکی از ۲۰ ساختمان را انتخاب کن؛ انتخاب همان لحظه روی قطعه‌ات ثبت می‌شود. مواد و زمان دقیق هر پنج مرحله زیر نام هر ساختمان آمده و مهرا کنار کارگاه همه را بررسی می‌کند.»<br>'+
            route1175()+'</div>'+catalogue1175());
      }else if(el.innerHTML.includes('کارگاه نجار و معمار')&&
         !el.innerHTML.includes('دارا — نجار')){
        const{m}=state1175();
        if(!m)daraNoPlot1175();
        else el.innerHTML=el.innerHTML.replace('</h2>',
          '</h2><div class="sub">🪚 دارا: «برای انتخاب نقشه باید همین‌جا کنار کارگاه باشی.»<br>'+
          route1175()+'</div>');
      }
      return r;
    };
  }
  if(typeof npcPanel==='function'){
    const prevNpc1175=npcPanel;
    npcPanel=function(b,...rest){
      if(b&&b.id==='outside-carpenter')return dara1175();
      if(b&&b.id==='outside-architect')return mehra1175();
      return prevNpc1175(b,...rest);
    };
  }
  if(typeof interact==='function'&&typeof findNear==='function'){
    const prevInteract1175=interact;
    interact=function(){
      if(scene==='outside'){
        const n=findNear();
        if(n&&n.type==='outsideWorkshop891'){
          if(typeof hero!=='undefined')hero.actionT=.45;
          return dara1175();
        }
      }
      return prevInteract1175();
    };
  }
  window.__v1175={daraDialogue1175:true,mehraDialogue1175:true,
    exact20x5MaterialsTimer1175:true,liveDeliveredBagTimerBuilderCancel1175:true,
    completedHouseNextUpgrade1175:true,workshopRouteCompass1175:true,
    instantChooseDeliverBuildCancelPreserved1175:true,
    extraButton:false,newSql:false,richCityV291Applied:false,
    skyIslandApplied:false,v1175:true};
})();

/* ===== v1245 item14 purchases/construction instant permanent =====
   Audit: plot claim, carpenter choose/upgrade, deliver, stage,
   cancel, market/echo/mail/home/guild/boss and NPC services
   already apply on the tap, journal the confirm, retry
   transient failures calmly and roll back only on a
   deterministic refusal (v1044-v1096). Real remaining gaps:
   (1) house MOVE (placement west/centre/east) was fire-and-
   forget: offline it was lost, double-tap sent it twice, a
   deterministic refusal never rolled back. (2) placement
   chosen before any house plan existed was dropped by
   choose (keepPlace read only the old build). Both fixed:
   move applies instantly, double-tap joins one confirm,
   confirm is journaled (reload resumes it), transient
   retries behind the tap, refusal restores the old place;
   pre-plan placement is kept and applied on choose. */
(function(){
'use strict';
if(window.__v1245)return;
const wait1245=ms=>new Promise(r=>setTimeout(r,ms));
let lastMove1245={key:'',at:0};
async function moveConfirm1245(place,prev,rec){
  const journal=window.__pending1062;
  const id=rec?rec.id:(journal?journal.add(
    {kind:'house-place',place,prev}).id:null);
  const set=st=>{if(journal)journal.set(id,{state:st})};
  const done=()=>{if(journal)journal.remove(id)};
  for(let i=0;;i++){
    set('sending');
    const r=typeof houseRpc255==='function'?
      await houseRpc255('etranom_house_build_sync_v963',
        {p_place:place,
         p_ready_at_ms:Math.max(0,Math.floor(
           +((S.houseBuild||{}).readyAt)||0))})
        .catch(()=>null)
      :{ok:false,missing:true};
    if(r&&r.ok){done();return{ok:true}}
    if(r&&r.stale){if(journal)journal.release(id);
      return{ok:false,stale:true}}
    if(r&&!r.offline&&!r.missing&&!r.ambiguous1061){
      /* deterministic refusal: restore the old place */
      done();
      const b=typeof houseBuildState253==='function'?
        houseBuildState253():null;
      if(b&&b.place===place){b.place=prev;
        if(typeof save==='function')save();
        const m=typeof myPlot==='function'?myPlot():null;
        if(m&&typeof showCarpenter==='function')
          showCarpenter(m.district,m.plot)}
      if(typeof toast==='function')
        toast('جابه‌جایی خانه ثبت نشد؛ جای قبلی برگشت، دوباره بزن.');
      return{ok:false}}
    /* transient/ambiguous: sync is idempotent, retry calmly */
    set('unsent');
    await wait1245(Math.min(60000,1000*Math.pow(2,Math.min(i,6))));
  }
}
if(window.__pending1062)
  window.__pending1062.register('house-place',
    rec=>moveConfirm1245(rec.place,rec.prev,rec));
if(typeof window.setHousePlace959==='function'){
  const prevSet1245=window.setHousePlace959;
  window.setHousePlace959=function(v){
    const place=Math.max(-1,Math.min(1,Math.floor(+v)||0));
    const key='house:place:'+place,now=Date.now();
    if(lastMove1245.key===key&&now-lastMove1245.at<700)
      return Promise.resolve(); /* double-tap = one move */
    lastMove1245={key,at:now};
    const b0=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    const prev=b0&&[-1,0,1].includes(b0.place)?b0.place:0;
    window.__housePlace1245=place;
    prevSet1245(v); /* instant local move + panel, busy guard kept */
    const b=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    if(b&&b.place===place&&place!==prev)
      return moveConfirm1245(place,prev,null);
    return Promise.resolve();
  };
}
if(typeof chooseHouseType253==='function'){
  const prevChoose1245=chooseHouseType253;
  chooseHouseType253=function(d,p,t){
    const r=prevChoose1245(d,p,t);
    const want=window.__housePlace1245;
    const b=typeof houseBuildState253==='function'?
      houseBuildState253():null;
    if(b&&!b.complete&&[-1,0,1].includes(want)&&
       b.place!==want){
      const prev=b.place||0;b.place=want;
      if(typeof save==='function')save();
      moveConfirm1245(want,prev,null);
    }
    return r;
  };
  if(typeof chooseHouseType!=='undefined')
    chooseHouseType=chooseHouseType253;
}
window.__v1245={item14:true,
  purchasesConstructionInstantPermanent:true,
  houseMoveJournaledRetryRollback:true,
  houseMoveDoubleTapOnce:true,
  prePlanPlacementKeptOnChoose:true,
  skyIndicatorBaseDrawMini:true,
  cityStaticLayerFullRes:true,
  extraButton:false,newSql:false};
})();

/* v1246 unique names (Eron 2026-12-25): every item/recipe/material/
   loot/consumable/gear/house/mount/companion/tower/sky-loot name is
   one unique word sharing no word token with any other name; region
   set pieces share only their set word inside their own set. IDs and
   save keys are preserved: legacy name-keyed loot migrates in place,
   server market/home legacy keys display through __legacy1246.
   Slot/type/region stay separate metadata beside the name. */
(function(){
  const LEGACY1246={"پر خاکستر": "مهتاب‌شاخ‌دار", "خاکستر فانوس": "شاهین‌زائر", "پوست سوخته گرگ": "غار‌بان", "ریشه مرده": "سحابی‌گزنده", "قلب ریشه‌سالار": "نمک‌ماجراجو", "خار روباه": "حلزون‌سوز", "پر تیغ‌دار": "دشت‌سردار", "لزج کرم ریشه": "جن‌تاب", "پوسته خارخون": "رون‌درنده", "تخم مادر بیشه": "شاهین‌خروشان", "پوسته سنگستر": "بید‌شاخ‌دار", "فلس خاکسترپوش": "سیمرغ‌ریز", "پای خرگوش خاکستری": "برف‌آباد", "بال زغالین": "دود‌زائر", "هسته اخگر": "بلوط‌شاخ‌دار", "فلس خاکستری": "موش‌تبر", "غده برق ورداش": "سیاهگوش‌فروزان", "چنگال گِل‌سنگ": "نور‌شمشیر", "منقار نیزار": "سوسن‌دژ", "شاخ مارسالار": "لاله‌جوشان", "پوست دشت‌گرد": "رون‌پیما", "یال علفزار": "ابر‌شکن", "قطعه زره شکسته": "رز‌نورد", "تار رون‌خورده": "شقایق‌سوز", "شاخ دشت جنوبی": "چمن‌سوزان", "هسته نگهبان واپسین": "موم‌چرنده", "ناقوس گلو": "دندان‌ملکه", "بال مه‌بر": "هاگ‌چین", "فلس پژواک‌خور": "یخ‌سرا", "پوست آینه‌ای زالو": "برگ‌افروز", "ناقوس نیزار": "چکاوک‌تاب", "سنگ غرق‌شده": "شعله‌بال‌دار", "پوسته زنگ‌خورده": "نیلوفر‌کاهن", "فلس شیشه‌مه": "جن‌درنده", "گوش پژواک‌کور": "فلس‌چرنده", "زنگ ترک‌خورده": "عنکبوت‌کاهن", "شاخ مه‌رو": "رز‌مرزبان", "پای آب‌نما": "سمندر‌گرد", "نور پژواکی": "زغال‌شکن", "پنجه باتلاق‌رو": "برگ‌چین", "قلب ریشه‌مادر": "روباه‌آباد", "پر مه‌خوان": "گرداب‌دم‌دار", "پوست آینه‌سیاه": "مه‌چرنده", "صفحه سنگ‌طنین": "زیتون‌سرا", "فانوس غرق": "آسمان‌برج", "قلاب واپسین پژواک": "وال‌چرنده", "ردای کاهن غرق": "درنا‌گسترا", "دندان سه‌صدا": "چمن‌شمشیر", "گلبرگ گوش‌دار": "گلزار‌کاهن", "شاخ ناقوس‌شکن": "سمور‌پیشوا", "تاج طنین قلب": "طاووس‌گاه", "قلب پژواک‌خوار اعظم": "آبنوس‌پادشاه", "پوست برف‌پنجه": "گوزن‌خروشان", "پر منقارسرما": "بنفشه‌سوز", "شاخ بلوری": "آسیاب‌روان", "فلس شکاف‌خز": "ساحل‌رزم", "قلب سنگ‌سرما": "خاکستر‌ملکه", "دندان آهن‌خوار": "خورشید‌چرنده", "بال زنگاربال": "سرب‌پیک", "حلقهٔ زره ریل‌خوار": "خاک‌نورد", "چراغ معدنچی": "اخگر‌گسترا", "چکش اعماق": "گوزن‌سوز", "پای بلوری": "رستگاری‌چرنده", "هاگ یخ‌تاب": "گرانیت‌خور", "فلس بلوری": "بلور‌سوزان", "خرده‌آینهٔ یخ": "زمین‌مرشد", "تاج بلور خاموش": "گرگ‌پرنده", "پر تندبادبال": "سمور‌کاهن", "پارچهٔ بادبر": "جوجه‌تیغی‌سوزان", "نیزهٔ یخ‌زده": "غار‌پادشاه", "پوست سنگ‌پوست": "غول‌سار", "شمشیر سردار بادگیر": "پروانه‌بر", "بال برف‌بال": "گلزار‌بر", "آهن‌خوردهٔ خالص": "شیر‌چشم‌دار", "منقار قله‌کرکس": "شیشه‌سرا", "عصای جادوگر یخ‌زده": "شقایق‌بان", "سپر دروازه قله": "قو‌کده", "تاج آهن‌سرد": "جغد‌پیما", "پوستهٔ نمک‌پوسته": "یشم‌فرمانروا", "چشم نمک‌چشم": "یشم‌زاد", "فلس ساحل‌مار": "صندل‌پرور", "صدف تیغ‌دار": "گلزار‌فشان", "لاک صخره نمکی": "طلا‌خروشان", "دم موش کشتی": "نقره‌بال‌دار", "کلاه ملوان نمک‌خورده": "شن‌شهر", "بازوی لنگرپیچ": "اخگر‌چشم‌دار", "دندان چوب‌خوار": "کاج‌سفیر", "شمشیر ناخدا": "لاک‌پشت‌سار", "پوست برق‌مارماهی": "عهد‌افروز", "بال طوفان‌بال": "آسمان‌گزنده", "نیش عقرب برق‌دار": "آبادی‌مرزبان", "پر رعدبال": "سنگ‌دار", "فانوس خاموش": "شاخ‌پنجه‌دار", "دندان کوسه خلیج": "روباه‌پیما", "گلوی طوفان‌خوان": "طوفان‌نیش‌دار", "ابریشم توربادبانی": "لاک‌پشت‌شاخ‌دار", "تیغ اسب دریایی": "افسون‌نورد", "فلس موج‌شکن": "چشم‌شکن", "بال طوفان‌اژدها": "زنبور‌روان", "غبار روح طوفان نمک": "کرکس‌بان", "زرهٔ خرچنگ زره‌برق": "کوه‌سار", "استخوان وال نمک‌پوش": "بنفشه‌چشم‌دار", "سه‌شاخهٔ دروازه‌بان": "تار‌برج", "تاج موج‌خوار نمکی": "بارو‌نیزه", "خرده‌شیشهٔ آفتاب‌سوخته": "ساعت‌چین", "تیغ آینه‌ای عقرب": "شن‌دار", "پوست سراب‌پیچ": "موش‌پاش", "پر شن‌خوار": "ماهی‌تاب", "قلب کورهٔ خاموش": "طوفان‌فشان", "چشم عروسک آینه‌شکن": "دود‌چکش", "زرهٔ خاکسترآینه (قطعه)": "سحابی‌کده", "بال تیغه‌شیشه": "زمرد‌پنجه‌دار", "غبار سایه‌نشین": "انار‌خزنده", "چکش استادکار بی‌چهره": "نیزار‌راهب", "غدهٔ مذاب‌شیشه": "آبنوس‌درنده", "حلقهٔ بدن کوره‌خز": "پژواک‌پیشوا", "پر شیشه‌سوز": "چنگال‌خروشان", "دندان شن‌گداز": "طلا‌پنجه‌دار", "شاخ دیو کوره خورشید": "بنفشه‌فرمانروا", "دم وارونه‌سایه": "سد‌ریز", "شاخ آینه‌قرن": "جوانه‌سردار", "نخ سراب": "رستگاری‌سوز", "عصای چاه خشک": "آبادی‌پیشوا", "تاج سراب خشکیده": "عاج‌گرد", "فلس شیشه‌بال": "خفاش‌سرا", "نشان خورشیدشکسته": "اختاپوس‌آباد", "دندان آینه‌خوار": "شامگاه‌زار", "خاکستر کوره‌بازان": "تاک‌رو", "کلید دروازهٔ آینه": "صندل‌پرنده", "قلب آینهٔ سوخته + بال سوخته": "سیاهگوش‌گاه", "کلاهک نورده": "رون‌زاد", "پوست هاگ‌پوش": "مرجان‌برج", "غدهٔ شب‌چراغ": "بلور‌پیکار", "نخ تارنور": "گوزن‌درنده", "هاگ مادر هاگ‌زار": "وزغ‌چرنده", "بال بلوربال": "بیشه‌شمشیر", "بلور پشت وزغ": "انتقام‌پرنده", "هستهٔ بلورخواب": "نخ‌سالار", "فلس ریشه‌بلور": "باتلاق‌سردار", "قلب نگهبان تالار بلور": "دشت‌زائر", "فانوس چشم ماهی": "تار‌بان", "لاک قارچ‌پشت": "سنبل‌پنجه‌دار", "غدهٔ هاگ‌برق": "ستاره‌درنده", "قطعه لاک سنگ‌قارچ": "شاهین‌دم‌دار", "تاج رود سیاه": "آبشار‌مرشد", "شاخ هاگ‌شاخ": "غار‌نیزه", "خز قارچ‌پوش": "لاجورد‌چشم‌دار", "پر نورچین": "کاج‌پنجه‌دار", "چشم عروسک هاگ‌زده": "جوانه‌پیکار", "عصای چوپان بیشه نورانی": "سپیده‌چکش", "نشان قارچ سیاه": "آبادی‌مرشد", "بال هاگ‌بال": "شهاب‌فرمانروا", "دندان بلورخوار": "کوره‌گشا", "کلنگ معدنچی گمشده": "لاله‌پیکار", "کلید قلب تاریک": "دشت‌زار", "قلب تاریک‌نور + هاگ باستانی": "عقیق‌راهب", "چرخ‌دندهٔ زنگ‌زده": "بذر‌ملکه", "دم کلیدی": "سحرگاه‌کمان", "پر سیاه عقربه‌ای": "شراب‌نیش‌دار", "خاکستر رهگذر": "یاس‌سرا", "کلید دروازهٔ ساعت": "سرب‌خور", "ذره‌بین ساعت‌ساز": "یال‌جوشان", "کلید کوک برنجی": "یشم‌سردار", "پارچهٔ چتر سیاه": "مس‌درنده", "زنجیر ساعت جیبی": "مرغزار‌سوز", "ساعت شنی ابدی (نادر)": "روح‌کاهن", "ساعت جیبی بی‌صاحب": "دندان‌نورد", "فنر بزرگ": "بلور‌سار", "زنگولهٔ برنجی": "ماهی‌شمشیر", "ملودی نفرین‌شده": "بازالت‌ملکه", "ترازوی زمان (نادر)": "استخوان‌پرور", "ماسک عقربهٔ وارونه": "عقاب‌شاخ‌دار", "پر جغد برج": "آتش‌پرنده", "تکهٔ زنگ نیم‌شب": "رون‌ملکه", "روبان زنگ‌زن": "قله‌سوز", "عقربهٔ سیزدهم (نادر)": "حلزون‌نگهبان", "پر چرخ‌دنده‌ای": "سوگند‌دوان", "فلس زنجیری": "هاگ‌راهب", "تاج خاکستر ثانیه‌ها (نادر)": "جن‌گشا", "قلب ساعت کوچک": "ویرانی‌گسترا", "شمشیر آونگی وارث (نادر)": "زمین‌فروزان", "قلب آخرین ثانیه (افسانه‌ای)": "ساحل‌پیما", "پوست خاکستری": "نیلوفر‌گزنده", "نیش گدازه‌ای": "جن‌ریز", "گلبرگ آتشین": "خار‌کاهن", "هستهٔ گدازهٔ کوچک": "عقرب‌پرنده", "تبر دامنهٔ سوخته (نادر)": "طوفان‌سرا", "فلس سنگ مذاب": "بارو‌پنجه‌دار", "پوست رود آتش": "سمور‌زائر", "پوستهٔ سنگ سیاه": "طاووس‌ملکه", "خاکستر روح غرق‌شده": "موج‌نشان", "تاج رود سیاه (نادر)": "حلزون‌دم‌دار", "خرده‌بلور آتش": "قناری‌برج", "تار سوزان": "برگ‌شمشیر", "بلور سرخ بزرگ": "گوزن‌سرا", "عصای بلور غار": "آب‌چشم‌دار", "بلور قلب آتش (نادر)": "هاگ‌گزنده", "پر کرکس خاکستر": "دم‌کمان", "شاخ سنگ مذاب": "آبشار‌تابان", "تکهٔ زرهٔ گدازه": "یشم‌گزنده", "فلس اژدهای جوان": "نهال‌پیما", "نیزهٔ شاهزادهٔ دهانه (نادر)": "سحرگاه‌گرز", "پر سوزان فرشته": "خرچنگ‌رو", "فلس اژدهای کهن": "گدازه‌دوان", "تخت ابسیدین شکسته (نادر)": "سحرگاه‌سردار", "اشک خاکستر زنده": "باغ‌کمان", "تیغ‌های ابسیدین وارث (نادر)": "دم‌شهر", "قلب بیدار زمین (افسانه‌ای)": "کهربا‌ریز", "پوست سپیدطوفان": "مرغزار‌بر", "خرده‌بلور یخ ابدی": "آهو‌پرور", "پر برف‌خور": "جوجه‌تیغی‌پیما", "مه یخین در شیشه": "غول‌فشان", "نشان دروازهٔ یخین": "شاخ‌شکن", "زرهٔ شوالیهٔ خاموش (قطعه)": "دود‌گاه", "تور مقبرهٔ سرد": "بلور‌روان", "استخوان یخ‌زده": "موش‌گرد", "پای بلورین": "زاغ‌خزنده", "شمشیر فرماندهٔ خاموش": "یال‌درخشان", "فلس دریاچهٔ یخی": "بازار‌پیشوا", "بال آینه‌ای": "خون‌دار", "نیزهٔ ماهی یخی": "دشت‌راهب", "بلور پشت خرس": "غول‌پادشاه", "سپر آینهٔ ابدی (قطعه)": "هدهد‌موبد", "عصای پادشاه بی‌تاج": "سیاهگوش‌سفیر", "گوی مشاور یخی": "ققنوس‌دژ", "زنجیر جلاد یخی": "دندان‌رو", "سایهٔ منجمد": "سایه‌راهب", "تاج سکوت یخین (قطعه)": "سیاره‌بان", "قلب سنگی یخ‌شکن": "ماهی‌راهب", "هستهٔ طوفان بزرگ": "اخگر‌سار", "دندان کرم بلورین": "غبار‌پنجه‌دار", "کتاب یخ ابدی (صفحه)": "زنبور‌پرور", "کلید قلب یخ": "یشم‌خور", "تاج وایزرون": "شهاب‌پیک", "خاکستر ستاره": "جن‌آباد", "خردهٔ شکاف آسمان": "شعله‌شهر", "روح خاکستر در شیشه": "کرم‌فرمانروا", "پر ستاره‌مرده": "قمر‌پیما", "نشان دشت خاکستر": "مریم‌راهب", "پر فرشتهٔ سقوط‌کرده": "حلزون‌دوان", "سنگ برج شکسته": "کلاغ‌زائر", "سایهٔ ستون آسمانی": "قلعه‌برج", "هستهٔ سنگ آسمانی": "کهربا‌رزم", "عصای کاهن سقوط‌کرده": "بلوط‌ماجراجو", "فلس خاکستر رود": "دروازه‌درخشان", "بال نور خاموش": "انار‌سفیر", "پوست مار ستاره‌ای": "سایه‌رو", "زنجیر روح آسمانی": "برف‌روان", "نیزهٔ رود نور مرده (قطعه)": "مریم‌نورد", "قطعهٔ تاج شکسته": "ستاره‌رو", "شنل ملکهٔ خاکستر (قطعه)": "دندان‌چین", "تبر جلاد آسمان (قطعه)": "تاج‌زاد", "سایهٔ تاج آخر": "برنج‌برج", "نشان فرماندهٔ تاج": "قمر‌نورد", "هستهٔ ستاره‌مرده": "اختاپوس‌پادشاه", "هالهٔ پایان جهان": "کوره‌چرنده", "دندان کرم شکاف": "کرکس‌زائر", "کتاب خاکستر ابدی (صفحه)": "پری‌نیش‌دار", "کلید دروازهٔ پایان": "مرغزار‌گسترا", "تاج خاکستر کایرون": "اژدها‌سفیر", "نشان گراز خاکستر": "شکوفایی‌پادشاه", "نشان جغد سوخته": "طاووس‌خزنده", "نشان مارمولک اخگر": "دریا‌بال‌دار", "نشان غول قارچی": "خورشید‌زار", "نشان اسکلت کماندار": "شفق‌جوشان", "نشان دیو آتش کوچک": "زنبور‌پیکار", "نشان گولم زغالی": "دندان‌درخشان", "نشان گوزن خارپوش": "عقیق‌نیش‌دار", "نشان شب‌پره خاکستر": "چنار‌چکش", "نشان سگ ریشه‌ای": "سنگ‌رو", "نشان قورباغه اخگر": "پیمان‌گسترا", "نشان ترول پوستی": "زیتون‌دوان", "نشان مار دودی": "سحرگاه‌شهر", "نشان عقرب خاکستر": "هاگ‌خور", "نشان اسب خاکستر": "زغال‌گرز", "نشان جادوگر خار": "عقیق‌سوز", "نشان شاه کلاغ زغالی": "شاخه‌ریز", "نشان لاک‌پشت مذاب": "رز‌راهب", "نشان اژدهای ریشه": "دشت‌رو", "نشان تایتان خاکستر": "اختاپوس‌کده", "نشان قورباغه خال‌دار نیزار": "ابر‌برج", "نشان مار سفید پژواک": "زمین‌شهر", "نشان خرچنگ سنگی نیزار": "زمین‌دژ", "نشان سنجاقک دم‌سبز": "سیمرغ‌چین", "نشان قورباغه قارچ‌پشت": "شیر‌نیش‌دار", "نشان مار سبز غرق‌شده": "ویرانی‌شهر", "نشان خرچنگ بنفش اعماق": "مهر‌فرمانروا", "نشان سنجاقک بال‌آینه": "آبنوس‌سپر", "نشان قورباغه چشم‌طلایی": "ابر‌گشا", "نشان مار بلورین باتلاق": "گرگ‌نیزه", "نشان خرچنگ خارپوش باتلاق": "کلاغ‌پیما", "نشان زنبور پژواک": "خرچنگ‌ملکه", "نشان وزغ شاخ‌دار آینه": "آب‌خور", "نشان زالوی گل‌آلود": "آسمان‌زائر", "نشان خرچنگ صخره‌ای باتلاق": "شاخه‌نشان", "نشان سنجاقک سایه‌بال": "سمندر‌پیک", "نشان قورباغه آتشین قلب": "برنج‌گزنده", "نشان مار پژواک‌خور": "مروارید‌تبر", "نشان خرچنگ شعله‌چشم": "کاج‌شهر", "نشان مگس نورانی باتلاق": "برج‌نگهبان", "نشان گرگ برف‌رو": "انتقام‌چشم‌دار", "نشان بز شاخ‌سیاه": "دندان‌ماجراجو", "نشان خفاش بنفش یخی": "خاکستر‌نیزه", "نشان روباه آتشین کوهستان": "غار‌پیما", "نشان گرگ رگه‌آهن": "شن‌تبر", "نشان بز ریش‌خاکستری": "شغال‌شهر", "نشان خفاش سرخ معدن": "روباه‌تبر", "نشان روباه دم‌آتش": "برج‌بال‌دار", "نشان گرگ زنگارپوش": "یاقوت‌پیما", "نشان بز بلورشاخ": "گدازه‌دیده‌بان", "نشان خفاش سایه‌بال": "موج‌گرد", "نشان روباه شعله‌دم": "خون‌مرزبان", "نشان گرگ شب‌رو کوهستان": "چنار‌کمان", "نشان بز شاخ‌خمیده": "سایه‌ریز", "نشان خفاش گوش‌دراز": "زمین‌دوان", "نشان روباه کوهستان سرد": "خرچنگ‌پاش", "نشان گرگ سپید قله": "طوفان‌شکن", "نشان قوچ سنگی قله": "انتقام‌گرز", "نشان خفاش بلوربال": "موم‌سار", "نشان روباه ستاره‌ای": "قو‌کمان", "نشان عقرب نمکی ساحل": "پر‌دوان", "نشان مار سپید ساحل": "چمن‌سرا", "نشان سوسک صدفی": "مرغزار‌پنجه‌دار", "نشان مرغ دریایی طوفان": "غول‌چرنده", "نشان عقرب کشتی‌شکسته": "کویر‌پیما", "نشان مار کبرای ساحل": "خون‌دوان", "نشان سوسک زنگارپوش": "آتش‌پیک", "نشان شاهین ساحل": "آبشار‌کاهن", "نشان عقرب آتشین نمک": "خاکستر‌پرور", "نشان مار کبرای برق": "بلور‌دار", "نشان سوسک چراغ‌دار": "جغد‌ماجراجو", "نشان شاهین چشم‌تیز": "عاج‌دم‌دار", "نشان عقرب آبی خلیج": "هدهد‌فرمانروا", "نشان مار دریایی خلیج": "اژدها‌سار", "نشان سوسک مرجانی": "عسل‌روان", "نشان مرغ طوفان نمک": "سوگند‌چکش", "نشان عقرب چشم‌برق": "زمین‌چرنده", "نشان مار اژدهای ساحل": "آب‌نگهبان", "نشان سوسک صدف‌پوش": "مروارید‌خروشان", "نشان شاهین چشم‌طوفان": "موج‌شهر", "نشان گراز شیشه‌ای": "جنگل‌تاب", "نشان جغد بیابان": "آبشار‌زار", "نشان مارمولک آینه‌ای": "شهاب‌پیما", "نشان غول قارچی بلوری": "عسل‌بر", "نشان اسکلت کوچ‌نشین": "تاک‌دوان", "نشان دیو سراب کوچک": "دیو‌شهر", "نشان گولم شیشه‌ای": "شیشه‌زاد", "نشان گوزن شاخ‌دار بیابان": "پوست‌نیش‌دار", "نشان شب‌پره شن": "پل‌سوزان", "نشان سگ کوره": "آب‌جوشان", "نشان قورباغه مذاب": "شراب‌شمشیر", "نشان ترول سنگی بیابان": "اختاپوس‌سوز", "نشان مار سراب": "چشمه‌پادشاه", "نشان عقرب شیشه‌ای": "سیب‌بر", "نشان اسب شن": "قلعه‌خور", "نشان جادوگر آینه": "عهد‌پنجه‌دار", "نشان شاه کلاغ بیابان": "لاک‌پشت‌درنده", "نشان لاک‌پشت مذاب بیابان": "لاجورد‌نشان", "نشان اژدهای شیشه‌ای": "عقرب‌ریز", "نشان تایتان بیابان": "خفاش‌گزنده", "نشان دیو هاگ‌پوش": "شعله‌گشا", "نشان مار بال‌دار قارچی": "چکاوک‌خروشان", "نشان سوسک نورانی هاگ": "سحرگاه‌کاهن", "نشان دیو سایه‌رو": "زنبور‌بال‌دار", "نشان مارماهی نورانی": "گل‌خور", "نشان سوسک بلورشاخ": "گلزار‌نیزه", "نشان خفاش چرمی غار": "وزغ‌پرنده", "نشان دیو بلورچشم": "عاج‌نیزه", "نشان مار شاخ‌دار غار": "زمین‌چکش", "نشان سوسک هاگ‌پوش": "دشت‌جوشان", "نشان خفاش شب‌رو": "افسون‌زائر", "نشان دیو تاریک‌نور": "زیتون‌چرنده", "نشان مار بنفش بیشه": "قناری‌نگهبان", "نشان سوسک قارچ‌پشت": "سیاره‌نگهبان", "نشان خفاش بال‌بنفش": "شیشه‌رو", "نشان دیو شعله‌قلب": "چکاوک‌برج", "نشان مار اژدهای هاگ": "چکاوک‌فشان", "نشان سوسک زره‌پوش": "ستاره‌برج", "نشان خفاش نورچشم": "چشمه‌پیما", "نشان گراز چرخ‌دنده‌ای": "جغد‌زار", "نشان جغد ساعت": "لاک‌پشت‌شهر", "نشان مارمولک زنگ‌زده": "مه‌تبر", "نشان غول قارچی شهر": "یشم‌سوزان", "نشان اسکلت نگهبان": "خار‌چکش", "نشان دیو ساعت کوچک": "شغال‌نشان", "نشان گولم چرخ‌دنده‌ای": "مرجان‌سوز", "نشان گوزن شاخ‌دار شهر": "کرم‌دژ", "نشان شب‌پره زنگوله‌ای": "مریم‌خروشان", "نشان سگ زنجیری": "خون‌دم‌دار", "نشان قورباغه چرخ‌دنده‌ای": "بنفشه‌پیکار", "نشان ترول سنگی شهر": "میوه‌پیما", "نشان مار زمان": "کهکشان‌چشم‌دار", "نشان عقرب زنجیری": "رعد‌سفیر", "نشان اسب ساعت": "جغد‌فرمانروا", "نشان جادوگر ساعت": "جوانه‌نشان", "نشان شاه کلاغ شهر": "خرس‌چرنده", "نشان لاک‌پشت مذاب شهر": "جنگل‌پرور", "نشان اژدهای چرخ‌دنده‌ای": "چکاوک‌سالار", "نشان تایتان شهر": "شغال‌ریز", "نشان گراز آتشفشانی": "مه‌زار", "نشان جغد خاکستر": "شیر‌شهر", "نشان مارمولک گدازه‌ای": "ماه‌تابان", "نشان غول قارچی آتشفشان": "دشت‌سار", "نشان اسکلت معدنچی آتش": "پیمان‌چرنده", "نشان گولم ابسیدین": "بلبل‌شکن", "نشان گوزن شاخ‌دار آتشفشان": "شعله‌سالار", "نشان سگ گدازه‌ای": "موج‌گاه", "نشان ترول سنگی آتشفشان": "سنبل‌پادشاه", "نشان مار گدازه‌ای": "فلس‌پیشوا", "نشان عقرب ابسیدین": "یوز‌سوز", "نشان جادوگر آتش": "سحرگاه‌گزنده", "نشان شاه کلاغ آتشفشان": "جوانه‌خزنده", "نشان لاک‌پشت مذاب آتشفشان": "آبنوس‌رو", "نشان اژدهای گدازه‌ای": "شکوفایی‌مرشد", "نشان تایتان آتشفشان": "ستاره‌تاب", "نشان گراز برفی": "سرو‌گسترا", "نشان جغد یخی": "عقیق‌خروشان", "نشان مارمولک یخبندان": "گرگ‌سوزان", "نشان اسکلت نگهبان یخی": "روباه‌افروز", "نشان دیو یخ کوچک": "دریا‌بان", "نشان گولم یخی": "سمور‌راهب", "نشان گوزن شاخ‌دار یخی": "آبشار‌کده", "نشان شب‌پره برفی": "اژدر‌پادشاه", "نشان سگ یخی": "کهربا‌کمان", "نشان قورباغه یخی": "سوگند‌نشان", "نشان ترول سنگی یخی": "چکاوک‌ریز", "نشان مار کولاک": "خفاش‌گرز", "نشان عقرب بلوری": "دروازه‌بال‌دار", "نشان اسب یخ‌زده": "عاج‌نشان", "نشان جادوگر یخ": "ستاره‌سار", "نشان شاه کلاغ یخی": "مه‌دم‌دار", "نشان لاک‌پشت مذاب یخی": "خون‌درخشان", "نشان اژدهای یخی": "خاک‌کاهن", "نشان تایتان یخی": "دیو‌تابان", "نشان گراز ستاره‌ای": "نقره‌ملکه", "نشان جغد ستاره": "نور‌روان", "نشان مارمولک ستاره‌ای": "بنفشه‌تابان", "نشان غول قارچی بلوری آسمانی": "سمندر‌دوان", "نشان اسکلت نگهبان تاج": "رعد‌پرور", "نشان دیو خاکستر کوچک": "اژدر‌رو", "نشان گولم آسمانی": "دود‌کاهن", "نشان گوزن شاخ‌دار آسمانی": "حلزون‌شهر", "نشان سگ شکاف": "سنجاب‌چکش", "نشان قورباغه آسمانی": "خرس‌فشان", "نشان ترول سنگی آسمانی": "جوانه‌دار", "نشان مار شکاف آسمان": "قلع‌رزم", "نشان عقرب ستاره‌ای": "بازالت‌سوزان", "نشان اسب خاکستر آسمانی": "قلع‌تابان", "نشان جادوگر خاکستر ابدی": "رز‌گاه", "نشان شاه کلاغ آسمانی": "روباه‌فشان", "نشان لاک‌پشت مذاب آسمانی": "بازار‌زاد", "نشان اژدهای خاکستر": "عقیق‌پیکار", "نشان تایتان تاج": "طاووس‌ماجراجو", "تیغ سپیدهٔ آسمان": "آبنوس‌پرور", "زرهٔ طوفان کهن": "چنار‌افروز", "تاج بلور پنهان": "طاووس‌دار", "شنل ققنوس آسمانی": "انتقام‌بال‌دار", "کمان گرگ ماه": "استخوان‌دار", "شمشیر تاج ستارهٔ پنهان": "آبادی‌پرور", "بذر گل ستاره": "خفاش‌فرمانروا", "عصارهٔ گل رعد": "کلاغ‌تابان", "نقشهٔ صورت فلکی پنهان": "زمرد‌کده", "خرده‌منشور رنگین‌کمان": "شفق‌گشا", "سنگ رعد زنده": "هاگ‌فروزان", "مروارید آبشار معلق": "قناری‌تاب", "مهر قلعهٔ باد": "نهال‌شمشیر", "قلب گردباد کهن": "نیزار‌بر", "بذر بلور زنده": "خندق‌بان", "خرده‌آینهٔ آسمان": "پولاد‌زاد", "مروارید دریاچهٔ شناور": "استخوان‌گشا", "کلید تالار ملکه": "گوزن‌فرمانروا", "اخگر همیشه‌روشن": "عنکبوت‌سرا", "شمش خورشید آسمانی": "قمر‌مرزبان", "ابسیدین قلب آتش": "جنگل‌چین", "پر ققنوس آسمانی": "وال‌نیزه", "بذر درخت مهتاب": "ابر‌موبد", "مروارید ماه کامل": "سپیده‌چرنده", "زنگ خواب ابدی": "شقایق‌پیما", "دندان گرگ ماه ابدی": "مروارید‌دار", "سکهٔ میدان تاج ستاره": "عقرب‌گرد", "صفحهٔ گمشدهٔ کتابخانهٔ ستاره‌ها": "شن‌تابان", "گل پنهان آسمان": "کاج‌ریز", "نگین پادشاه پنهان آسمان": "چکاوک‌زار"};
  window.__legacy1246=LEGACY1246;
  let done=false;
  function migrate1246(){
    if(done||typeof S==='undefined'||!S||typeof S!=='object')return;
    done=true;let changed=false;
    const renameMap=obj=>{
      if(!obj||typeof obj!=='object'||Array.isArray(obj))return;
      for(const k of Object.keys(obj)){
        const n=LEGACY1246[k];if(!n||n===k)continue;
        obj[n]=(typeof obj[n]==='number'?obj[n]:0)+
          (typeof obj[k]==='number'?obj[k]:1);
        delete obj[k];changed=true;
      }};
    if(S.loot)renameMap(S.loot.named);
    if(S.ashHome){renameMap(S.ashHome.trophies);
      const st=S.ashHome.storage;
      if(st&&typeof st==='object')for(const k of Object.keys(st)){
        if(!k.startsWith('named:'))continue;
        const n=LEGACY1246[k.slice(6)];if(!n)continue;
        st['named:'+n]=(st['named:'+n]||0)+(st[k]||0);
        delete st[k];changed=true;
      }}
    const q=S.skyQuest||S.sky;
    if(q&&Array.isArray(q.skyLoot)){
      q.skyLoot=[...new Set(q.skyLoot.map(x=>LEGACY1246[x]||x))];
      changed=true;
    }
    if(changed&&typeof save==='function')save();
  }
  const iv=setInterval(()=>{migrate1246();if(done)clearInterval(iv)},800);
  setTimeout(migrate1246,1500);
  window.__v1246={uniqueNames:true,legacyMigrated:true,
    setWordOnlyWithinSet:true,idsPreserved:true,
    extraButton:false,newSql:false};
})();
