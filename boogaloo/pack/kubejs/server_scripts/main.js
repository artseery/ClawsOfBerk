ServerEvents.recipes(event => {
    event.remove({ id: 'minecraft:copper_trapdoor' })
    event.shaped('minecraft:copper_trapdoor', ['##', '##'], { '#': 'minecraft:copper_ingot' })
        .id('kubejs:minecraft/copper_trapdoor')
    }
)
