ServerEvents.recipes(event => {
  const COIL = 'oritech:magnetic_coil'
  const SILICON = 'oritech:silicon'
  const ENDERIC = 'oritech:enderic_compound'

  const reshaped = (name, pattern, key) => {
    event.remove({ id: `buildinggadgets2:${name}` })
    event.shaped(`buildinggadgets2:${name}`, pattern, key).id(`kubejs:buildinggadgets2/${name}`)
  }

  reshaped('gadget_building', ['IRI', 'CLC', 'ISI'], {
    I: '#c:ingots/iron', R: '#c:dusts/redstone', C: COIL, L: '#c:gems/lapis', S: SILICON
  })

  reshaped('gadget_exchanging', ['IRI', 'CPC', 'ISI'], {
    I: '#c:ingots/iron', R: '#c:dusts/redstone', C: COIL, P: 'minecraft:piston', S: SILICON
  })

  reshaped('gadget_destruction', ['IRI', 'ETE', 'ISI'], {
    I: '#c:ingots/iron', R: '#c:dusts/redstone', E: ENDERIC, T: 'minecraft:tnt', S: SILICON
  })

  reshaped('gadget_copy_paste', ['IRI', 'CEC', 'ISI'], {
    I: '#c:ingots/iron', R: '#c:dusts/redstone', C: COIL, E: ENDERIC, S: SILICON
  })

  reshaped('gadget_cut_paste', ['IRI', 'CXC', 'ISI'], {
    I: '#c:ingots/iron', R: '#c:dusts/redstone', C: COIL, X: 'minecraft:shears', S: SILICON
  })

  reshaped('template_manager', ['IRI', 'PSP', 'ICI'], {
    I: '#c:ingots/iron', R: '#c:dusts/redstone', P: 'minecraft:paper', S: SILICON, C: COIL
  })
})
