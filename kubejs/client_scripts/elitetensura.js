// EMI does not list Elite Tensura Addon's items: the pack uses none of them (changelogs/elitetensura_integration.md).
RecipeViewerEvents.removeEntriesCompletely('item', event => {
  event.remove('@elitetensura')
})
