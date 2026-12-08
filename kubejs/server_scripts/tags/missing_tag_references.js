// Tag entries that point at objects this pack does not register.
//
// Vanilla's TagLoader refuses a whole tag when one required entry is missing, and every tag
// that includes it fails too. A tag entry from another pack can't be taken out with a data
// file (tag files from different packs are merged, and NeoForge's "remove" list can't remove
// an entry that doesn't resolve), so the bad entries are removed here, after the files are
// read and before the tags are built. Each removal only happens while the object is really
// missing, so the tags stay complete if the optional mod is ever added.

// Ids (and namespaces) present in the registry this tag event is for.
function tcuRegistryIds(event) {
  const ids = {}
  const namespaces = {}
  event.getElementIds().forEach(id => {
    ids[String(id)] = true
    namespaces[String(id.getNamespace())] = true
  })
  return { ids: ids, namespaces: namespaces }
}

// Removes each listed id from the tag unless the registry has it.
function tcuDropMissingIds(event, known, tag, ids) {
  ids.forEach(id => {
    if (!known.ids[id]) event.remove(tag, id)
  })
}

// Removes every entry of each listed namespace from the tag unless the registry has
// anything from that namespace (the optional mod isn't installed).
function tcuDropMissingNamespaces(event, known, tag, namespaces) {
  namespaces.forEach(ns => {
    if (!known.namespaces[ns]) event.remove(tag, '@' + ns)
  })
}

ServerEvents.tags('block', event => {
  const known = tcuRegistryIds(event)

  // TCU Adjustments renames Mob Repellent's Terracotta Brazier to the Magicule Repelling
  // Brazier (MobRepellentMainMixin), but Mob Repellent's own mineable/pickaxe tag still
  // names the old id. That one entry broke minecraft:mineable/pickaxe and every tag that
  // includes it (mineable/multitool, Twilight Forest's block-and-chain, Artifacts' digging
  // claws), so pickaxes had no mineable blocks at all. TCU's own
  // data/minecraft/tags/block/mineable/pickaxe.json adds the renamed id (optional entry).
  if (!known.ids['mob_repellent:terracotta_brazier']) {
    event.remove('minecraft:mineable/pickaxe', 'mob_repellent:terracotta_brazier')
  }

  // Bits 'n' Tracks adds Design n' Decor cogwheels; Design n' Decor isn't in the pack.
  tcuDropMissingNamespaces(event, known, 'bits_n_bobs:extra_cogwheel_chain_candidates', ['dndecor'])
})

ServerEvents.tags('item', event => {
  const known = tcuRegistryIds(event)

  // Spears (spear-backport) adds its spears to other mods' tags; those mods aren't in the pack.
  tcuDropMissingIds(event, known, 'dragonloot:explosion_resistant', ['dragonloot:dragon_spear'])
  tcuDropMissingIds(event, known, 'enderitemod:enderite_items', ['enderitemod:enderite_spear'])
})

ServerEvents.tags('enchantment', event => {
  const known = tcuRegistryIds(event)

  // Curio Enchantment's Various is only registered with Iron's Spells 'n Spellbooks.
  tcuDropMissingIds(event, known, 'curio_enchantment:devoted_exclusive', ['curio_enchantment:various'])
})

ServerEvents.tags('worldgen/biome', event => {
  const known = tcuRegistryIds(event)

  // Medieval Buildings and its Nether Edition list biomes from biome mods the pack doesn't
  // have. Without this the whole has_structure tags fail and those structures never generate.
  const overworldMods = ['biomesoplenty', 'biomeswevegone', 'terralith']
  ;['fort', 'house_1', 'house_2', 'tower'].forEach(structure => {
    tcuDropMissingNamespaces(event, known, 'medieval_buildings:has_structure/' + structure, overworldMods)
  })
  const netherMods = ['betternether', 'biomesoplenty', 'incendium']
  ;['castle', 'house', 'ship', 'shrine'].forEach(structure => {
    tcuDropMissingNamespaces(event, known, 'medieval_nether:has_structure/' + structure, netherMods)
  })
})
