// Tensura Ascensions (ascension) is in the pack for four race lines only: the Grung (Frog), the Kindred
// (Bloodfiend), the Void Dragon kin (Ender Dragonewt) and the Lesser Dragon (Corrupted Dragonkin) lines.
// Its 14 Unique and 11 Ultimate Skills are in the pack too (with the items they and the Awakening ritual
// use); nothing else of it is. See changelogs/ascension_progress.md.
// Nothing is unregistered: saved worlds and the mod's own code still find every entry.

// Its items cannot be crafted, except the three the Awakening ritual needs.
ServerEvents.recipes(event => {
  // The Awakening ritual's altar, its Deepslate Magic Blocks and the Ultimate Catalyst stay craftable.
  const kept = ['ascension:awakening_altar', 'ascension:deepslate_magic_block', 'ascension:ultimate_catalyst']
  event.remove({ mod: 'ascension', not: kept.map(id => ({ id: id })) })
})

// Its two enchantments never come from the enchanting table, loot, trades or mob gear.
ServerEvents.tags('enchantment', event => {
  for (const tag of ['minecraft:in_enchanting_table', 'minecraft:on_random_loot', 'minecraft:tradeable',
      'minecraft:on_mob_spawn_equipment']) {
    event.remove(tag, ['ascension:ep_attunement', 'ascension:serrated'])
  }
})

// The skills the pack does not use (also in config/skill_blacklist.json) leave Tensura's skill lists, so no
// picker that reads them rolls a skill that can never be learned. The kept race skills stay.
const ASCENSION_UNUSED_SKILLS = [
  'sharpened_claws', 'angel_wings', 'intimidating_roar', 'energy_charge', 'maximum_charge', 'magicule_attunement', 'magicule_resonance', 'magicule_dominion',
  'magicule_nourishment', 'hell_passage', 'hyperbolic_passage', 'image_training', 'magnetized_vacuum', 'blockade', 'judgement_pulse', 'judgement_ray',
  'light_beam', 'blood_wave', 'blood_tendril', 'blood_curdle', 'blood_zone', 'disintegration'
].map(id => `ascension:${id}`)

ServerEvents.tags('manascore_skill:skills', event => {
  for (const tag of ['tensura:unique_skills', 'tensura:extra_skills', 'tensura:common_skills',
      'tensura:intrinsic_skills', 'tensura:battlewill', 'tensura:aspectual_magic']) {
    event.remove(tag, ASCENSION_UNUSED_SKILLS)
  }
})

// Its 14 Unique Skills are Tensura Uniques like any other (four of them were missing from the tag).
ServerEvents.tags('manascore_skill:skills', event => {
  event.add('tensura:unique_skills', ['ascension:great_mage', 'ascension:eye_of_mind', 'ascension:king_of_curses', 'ascension:bubble_majin', 'ascension:sealer', 'ascension:dragon_slayer', 'ascension:imprisoned_jester', 'ascension:deus_sanguis', 'ascension:trash_gamer', 'ascension:punishing_bird', 'ascension:judgement_bird', 'ascension:big_bird', 'ascension:the_system', 'ascension:shadow_necromancer'])
})
