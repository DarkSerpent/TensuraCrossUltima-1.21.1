const UNUSED_ASCENSION_ITEMS = ['ascension:blood_elemental_spawn_egg', 'ascension:blood_wisp_spawn_egg', 'ascension:cracked_gilded_diorite', 'ascension:gilded_diorite', 'ascension:gilded_diorite_panel', 'ascension:halo_spirit_spawn_egg', 'ascension:halo_vessel_spawn_egg', 'ascension:heaven_essence', 'ascension:hyperbolic_fabric', 'ascension:lucky_gacha', 'ascension:magicule_enhancer', 'ascension:ringed_conclave', 'ascension:ringed_requiem']

// EMI does not list the Tensura Ascensions items nothing in the pack uses (changelogs/ascension_progress.md).
RecipeViewerEvents.removeEntriesCompletely('item', event => {
  // Only the items nothing enabled uses: the Unique and Ultimate Skills and the Awakening ritual use the rest.
  for (const id of UNUSED_ASCENSION_ITEMS) event.remove(id)
})
