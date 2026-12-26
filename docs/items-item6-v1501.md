# v1501 item6 worn design actually applied (2026-12-27 Tehran)
Faults found by audit+harness: (1) wornDesign1495 hue/scale/glow/lift were
computed only into the design sig, never drawn — equipping a non-starter
item changed nothing visible on the character. (2) equipped1444 used raw
sourcePack/regionGear whenever ANY item was equipped, so worn starter
weapon/armor vanished from design identity and source+region same-kind
double-counted. (3) worn identity was stale while sprite decoded.
Fix: equipVisual1257 is the one worn-set truth (kind=id); wornAgg1501
aggregates exact worn items -> feet-anchored whole-body scale (.97-1.05),
lift (-3..3), ground glow rings in worn items' glow colours integrated
with contact shadow. No overlay piece, no colour wash (filter none kept),
gunner offhand/shield still excluded. Identity updates pre-decode too.
Disposable in-game (fresh account, gunner, Eron untouched): badge exact
v1501 no mark, portrait+landscape; worn before armor+weapon starter
scale .973 lift1 glow #69f0ae; granted-owned helmet item_recipe_0_3_0
(simulated drop) equipped via real equipSourceItem828 -> worn 3 items
starter kept, scale 1.002 lift0 glows +#ff8a80, stats changed, bag
3/16 slots; reload landscape: equipped+worn persisted, badge v1501
FPS61 توان358 سقف60. jsdom mutation stack error seen once (harness env).
Honest: parameterised whole-body composition, NOT painted body per
race/class/custom/item/set/animation/direction combo; visual quality
needs Eron phone approval. Item6 NOT ticked. Sky north 03:30-03:45 not
attempted (stage finished before window, no waiting/consuming).
