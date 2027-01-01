ServerEvents.recipes(event => {
  // The potato mod never gave its cutter a recipe, so fries couldn't be made
  event.shaped('reimaginingpotatoes:poisonous_potato_cutter', [
    ' P ',
    'PSP',
    ' P '
  ], {
    P: 'minecraft:poisonous_potato',
    S: 'minecraft:stonecutter'
  }).id('kubejs:potato/poisonous_potato_cutter')

  event.shaped('boogaloo_core:spud_gun', [
    ' P ',
    'PGP',
    ' P '
  ], {
    P: 'reimaginingpotatoes:potato_planks',
    G: 'scguns:blunderbuss'
  }).id('kubejs:potato/spud_gun')

  event.shaped('boogaloo_core:fry_cutter', [
    ' B ',
    'BGB',
    ' C '
  ], {
    B: 'reimaginingpotatoes:toxic_beam',
    C: 'reimaginingpotatoes:poisonous_potato_cutter',
    G: 'scguns:boomstick'
  }).id('kubejs:potato/fry_cutter')

  event.shaped('boogaloo_core:hot_potato_launcher', [
    ' A ',
    'DGD',
    ' R '
  ], {
    A: 'alexscaves:amber',
    R: 'reimaginingpotatoes:toxic_resin',
    D: 'reimaginingpotatoes:dent',
    G: 'scguns:dozier_rl'
  }).id('kubejs:potato/hot_potato_launcher')

  const suitParts = {
    helmet: 'reimaginingpotatoes:poisonous_potato_block',
    chestplate: 'reimaginingpotatoes:potato_battery',
    leggings: 'reimaginingpotatoes:poisonous_potato_block',
    boots: 'reimaginingpotatoes:poisonous_potato_block'
  }
  Object.keys(suitParts).forEach(part => {
    event.shaped(Item.of(`integrated_superheroes:poisonous_potato_iron_man_${part}`), [
      ' A ',
      'RPR',
      ' S '
    ], {
      A: 'alexscaves:amber',
      R: 'reimaginingpotatoes:toxic_resin',
      P: `marvel:iron_man_mark_7_${part}`,
      S: suitParts[part]
    }).id(`kubejs:marvel/poisonous_potato_iron_man_${part}`)
  })

  // Four phantom membranes and a potato was too cheap for a working elytra
  event.remove({ id: 'reimaginingpotatoes:poisonous_polytra' })
  event.shaped('reimaginingpotatoes:poisonous_polytra', [
    'MBM',
    'MAM',
    'BPB'
  ], {
    M: 'minecraft:phantom_membrane',
    B: 'reimaginingpotatoes:toxic_beam',
    A: 'alexscaves:amber',
    P: 'minecraft:poisonous_potato'
  }).id('kubejs:potato/poisonous_polytra')

  // Potato versions of other mods' recipes. The normal recipes stay.
  event.shaped('oritech:basic_battery', [
    ' S ',
    'PCP'
  ], {
    S: '#c:ingots/steel',
    C: '#c:ingots/electrum',
    P: 'reimaginingpotatoes:potato_battery'
  }).id('kubejs:potato/basic_battery')

  event.shaped('scguns:gas_grenade', [
    ' R ',
    'RGR',
    ' I '
  ], {
    R: 'reimaginingpotatoes:toxic_resin',
    G: 'minecraft:glass_bottle',
    I: 'minecraft:iron_ingot'
  }).id('kubejs:potato/gas_grenade')

  event.shapeless('3x scguns:gas_grenade_round', [
    'minecraft:iron_ingot',
    'minecraft:iron_ingot',
    'reimaginingpotatoes:toxic_resin',
    'oritech:nickel_nugget'
  ]).id('kubejs:potato/gas_grenade_round')
})
