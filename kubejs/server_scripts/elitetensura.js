// Elite Tensura Addon (elitetensura) is in the pack for the Saiyan race line only (Lesser, Medium, High and Divine
// Saiyan, with Kaioken) and Kamehameha, which only a Saiyan can learn. Everything else of it is switched off: its
// configs in config/tensura/EliteTensura/, its event handlers and network clients by TCU Adjustments
// (adjustments/elitetensura/), and its recipes, skill tags and creative tabs here.
// See changelogs/elitetensura_integration.md. Nothing is unregistered: saved worlds still find every entry.

// None of its items can be crafted. Its Create recipes (Tensura ores and ingots, under Create's namespace) go too.
ServerEvents.recipes(event => {
  event.remove({ mod: 'elitetensura' })
  for (const id of ['create:compacting/high_magisteel_ingot', 'create:compacting/hihiirokane_ingot',
      'create:compacting/low_magisteel_ingot', 'create:compacting/magisteel_from_ore',
      'create:compacting/magisteel_from_ore_block', 'create:compacting/magisteel_from_shard',
      'create:compacting/mithril_ingot', 'create:compacting/orichalcum_ingot',
      'create:crushing/high_quality_magic_crystal', 'create:crushing/magic_ore', 'create:crushing/magic_ore_block']) {
    event.remove({ id: id })
  }
})

// The skills the pack does not use (also in config/skill_blacklist.json) leave Tensura's skill lists, so no picker
// that reads them rolls a skill that can never be learned. Kamehameha stays in Aspectual Magic and Kaioken in the
// intrinsic skills.
const ELITE_UNUSED_SKILLS = [
  'basiliskskin_ultimate', 'raphealskill', 'ouroboros', 'voidsovereign', 'beelzebuth', 'hephaestus', 'gaia',
  'mechanical_hands', 'mechanical_eyes', 'meditation', 'iron_resolve', 'scavenger', 'ancient_soul',
  'runesmiths_insight', 'crocodile_skin', 'voidedge', 'hecate', 'stillness', 'fortunes_eye', 'unbreakable',
  'elder_soul', 'brain', 'static_chain', 'gravity_well'
].map(id => `elitetensura:${id}`)

ServerEvents.tags('manascore_skill:skills', event => {
  for (const tag of ['tensura:unique_skills', 'tensura:ultimate_skills', 'tensura:extra_skills',
      'tensura:aspectual_magic', 'tensura:gravity_skills', 'tensura:lightning_skills']) {
    event.remove(tag, ELITE_UNUSED_SKILLS)
  }
})
