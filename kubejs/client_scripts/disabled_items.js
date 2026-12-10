// EMI does not list Tensura TNO's Required Quest Reset Scroll: it is uncraftable (scripts/disable_quest_reset_scroll.zs).
RecipeViewerEvents.removeEntriesCompletely('item', event => {
  event.remove('tensura_tno:required_quest_reset_scroll')
})
