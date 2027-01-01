ServerEvents.recipes(event => {
  event.shaped('antos:computer', ['AAC', 'BDE', 'AAA'], {
    A: '#c:ingots/iron',
    B: '#c:ingots/copper',
    C: 'minecraft:glass',
    D: 'minecraft:repeater',
    E: 'minecraft:redstone_torch'
  }).id('kubejs:antos/computer')
  if (Platform.isLoaded('createcybernetics')) {
    event.shaped(Item.of('antos:floppy_disk', '[antos:floppy_disk="integrated_boogaloo:netrunner_kit"]'), ['RLR', 'IMI', 'RIR'], {
      R: 'minecraft:redstone',
      L: 'createcybernetics:link_cable',
      I: '#c:ingots/iron',
      M: 'createcybernetics:machine_casing'
    }).id('kubejs:antos/netrunner_kit_disk')
  }
})
