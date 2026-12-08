// Elite Tensura Addon is in the pack for the Saiyan line and Kamehameha only (changelogs/elitetensura_integration.md):
// none of its items is used, so both of its creative tabs are emptied and its items leave the search tab.
StartupEvents.modifyCreativeTab('elitetensura:elite_tensura_tab', event => {
  event.remove('@elitetensura')
  event.remove('patchouli:guide_book')
})
StartupEvents.modifyCreativeTab('elitetensura:elitetensura_items', event => {
  event.remove('@elitetensura')
})
