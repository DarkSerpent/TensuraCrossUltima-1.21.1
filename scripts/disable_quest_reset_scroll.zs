// The pack does not let players reroll their Slime Throne Extras required (Prestige) quests (the user, 2026-12-09):
// Tensura TNO's Required Quest Reset Scroll is uncraftable and never drops.
craftingTable.remove(<item:tensura_tno:required_quest_reset_scroll>);
loot.modifiers.register(
    "disable_required_quest_reset_scroll",
    crafttweaker.api.loot.condition.LootConditions.none(),
    crafttweaker.api.loot.modifier.CommonLootModifiers.remove(<item:tensura_tno:required_quest_reset_scroll>)
);
