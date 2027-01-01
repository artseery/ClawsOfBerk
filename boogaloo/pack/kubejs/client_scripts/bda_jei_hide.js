RecipeViewerEvents.removeEntries('item', e => {
  e.remove('bda:chicken_spawn_egg')
  e.remove('bda:sheep_spawn_egg')

  e.remove(/^bda:hooligan_round_shield_\d+$/)

  e.remove('bda:tame_staff')
  e.remove('bda:hatch_stick')

  e.remove('bda:night_fury_egg')
  e.remove('bda:deadly_nadder_egg')
  e.remove('bda:gronckle_egg')
  e.remove('bda:night_fury_spawn_egg')
  e.remove('bda:deadly_nadder_spawn_egg')
  e.remove('bda:gronckle_spawn_egg')

  e.remove('bda:dragon_saddle')

  e.remove('bookofdragons:viking_anvil')
  e.remove('bookofdragons:fireproof_scalemail')
})
