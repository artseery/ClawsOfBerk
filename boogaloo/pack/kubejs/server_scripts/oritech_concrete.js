ServerEvents.recipes(event => {
  const colors = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
    'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']
  colors.forEach(color => {
    event.custom({
      type: 'oritech:centrifuge_fluid',
      fluidInput: { fluid: 'minecraft:water', amount: 125 },
      ingredients: [{ item: `minecraft:${color}_concrete_powder` }],
      results: [{ id: `minecraft:${color}_concrete`, count: 1 }],
      time: 20
    }).id(`kubejs:oritech/centrifuge/${color}_concrete`)
  })
})
