ItemEvents.modification(event => {
  for (let piece of ['helmet', 'chestplate', 'leggings', 'boots']) {
    event.modify(`integrated_superheroes:antzilla_iron_man_${piece}`, item => {
      item.setUnbreakableWithTooltip()
    })
  }
  for (let set of ['guardian', 'assailant']) {
    for (let piece of ['helmet', 'chestplate', 'leggings', 'boots']) {
      event.modify(`antarchy:royal_${set}_${piece}`, item => {
        item.setUnbreakableWithTooltip()
      })
      event.modify(`integrated_superheroes:royal_${set}_iron_man_${piece}`, item => {
        item.setUnbreakableWithTooltip()
      })
    }
  }
})
