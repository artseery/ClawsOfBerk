ServerEvents.recipes(event => {
  const colors = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']
  colors.forEach(color => {
    event.remove({ output: `travelersbackpack:${color}_sleeping_bag` })
    event.shaped(`travelersbackpack:${color}_sleeping_bag`, ['##X'], {
      '#': `minecraft:${color}_wool_slab`,
      X: 'minecraft:white_wool'
    }).group('sleeping_bag').id(`kubejs:travelersbackpack/${color}_sleeping_bag`)
  })

  event.remove({ output: 'travelersbackpack:magnet_upgrade' })
  event.shaped('travelersbackpack:magnet_upgrade', ['S Z', 'SCZ', ' F '], {
    S: 'alexscaves:scarlet_neodymium_ingot',
    Z: 'alexscaves:azure_neodymium_ingot',
    C: 'travelersbackpack:blank_upgrade',
    F: 'alexscaves:ferrouslime_ball'
  }).id('kubejs:travelersbackpack/magnet_upgrade')
})
