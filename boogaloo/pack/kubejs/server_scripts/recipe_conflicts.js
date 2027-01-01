ServerEvents.recipes(event => {
  const reshape = (id, output, pattern, key) => {
    event.remove({ id: id })
    event.shaped(output, pattern, key).id(`integrated_boogaloo:recipe_conflicts/${id.replace(':', '/')}`)
  }

  reshape('abyssal_decor:blackwood_shingles_recipe', '4x abyssal_decor:blackwood_shingles', ['T ', ' T'], { T: 'abyssal_decor:blackwood_trim' })
  reshape('abyssal_decor:cinnamon_paneling_recipe', '4x abyssal_decor:cinnamon_paneling', ['T ', ' T'], { T: 'abyssal_decor:cinnamon_trim' })
  reshape('abyssal_decor:brick_trapdoor_recipe', '2x abyssal_decor:brick_trapdoor', ['BBB', 'B B'], { B: 'minecraft:bricks' })
  reshape('abyssal_decor:iron_ball_recipe', '5x abyssal_decor:iron_ball_item', ['I I', ' I ', 'I I'], { I: 'minecraft:iron_ingot' })
  reshape('abyssal_decor:iron_sewer_grate_recipe', '2x abyssal_decor:iron_sewer_grate', ['IBI'], { I: 'minecraft:iron_ingot', B: 'minecraft:iron_bars' })

  reshape('infinity:black_matter', 'infinity:black_matter', ['CCC', 'CCC', 'CCC'], { C: 'minecraft:black_concrete' })
  reshape('infinity:white_matter', 'infinity:white_matter', ['CCC', 'CCC', 'CCC'], { C: 'minecraft:white_concrete' })

  reshape('minecraft:copper_chest', 'minecraft:copper_chest', [' I ', 'ICI', ' I '], { I: 'minecraft:copper_ingot', C: 'minecraft:chest' })

  reshape('thematic:cell_door', '3x thematic:cell_door', ['BB', 'BI', 'BB'], { B: 'minecraft:iron_bars', I: 'minecraft:iron_ingot' })
  reshape('oritech:crafting/techdoor', 'oritech:tech_door', ['II', 'IR', 'II'], { I: 'minecraft:iron_ingot', R: 'minecraft:redstone' })
  reshape('malisisdoorsreborn:rusty_ladder', '2x malisisdoorsreborn:rusty_ladder', ['N N', 'NNN', 'N N'], { N: 'minecraft:iron_nugget' })

  const ammoBox = 'scguns:ammo_box'
  reshape(ammoBox, ammoBox, ['NNN', 'N N', 'III'], { N: 'minecraft:iron_nugget', I: 'minecraft:iron_ingot' })

  event.remove({ id: 'dimdoors:gravel_button' })
  event.shapeless('2x dimdoors:gravel_button', ['minecraft:gravel', 'minecraft:gravel'])
    .id('integrated_boogaloo:recipe_conflicts/dimdoors/gravel_button')

  event.remove({ id: 'securitycraft:reinforced_deepslate_tiles', type: 'minecraft:crafting_shaped' })
  event.shaped('4x securitycraft:reinforced_deepslate_tiles', ['BB', 'BB'], { B: 'securitycraft:reinforced_deepslate_bricks' })
    .id('integrated_boogaloo:recipe_conflicts/securitycraft/reinforced_deepslate_tiles')

  const bookshelfPlanks = {
    dark_oak: 'minecraft:dark_oak_planks',
    birch: 'minecraft:birch_planks',
    warped: 'minecraft:warped_planks',
    bamboo: 'minecraft:bamboo_planks',
    acacia: 'minecraft:acacia_planks',
    mangrove: 'minecraft:mangrove_planks',
    jungle: 'minecraft:jungle_planks',
    spruce: 'minecraft:spruce_planks',
    cherry: 'minecraft:cherry_planks',
    crimson: 'minecraft:crimson_planks',
    willow: 'natures_spirit:willow_planks'
  }
  Object.keys(bookshelfPlanks).forEach(wood => {
    event.remove({ id: `thematic:${wood}_bookshelf` })
    event.shapeless(`thematic:${wood}_bookshelf`, ['minecraft:bookshelf', bookshelfPlanks[wood]])
      .id(`integrated_boogaloo:recipe_conflicts/thematic/${wood}_bookshelf`)
  })

  event.remove({ id: 'oritech:grinder/adamant' })
  event.remove({ id: 'oritech:pulverizer/adamant' })

  const silverDragonArmor = {
    neck: ['###', ' ##'],
    head: [' ##', '###'],
    body: ['###', '###', '# #'],
    tail: ['  #', '## ']
  }
  Object.keys(silverDragonArmor).forEach(piece => {
    reshape(`iceandfire:dragonarmor_silver_${piece}`, `iceandfire:dragonarmor_silver_${piece}`, silverDragonArmor[piece], { '#': 'abyssal_decor:moonsilver_block' })
  })
})
