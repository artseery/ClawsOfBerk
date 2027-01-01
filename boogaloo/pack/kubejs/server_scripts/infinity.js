ServerEvents.recipes(event => {
	event.remove({ id: 'infinity:netherite_block_from_netherite_slab_stonecutting' });
	event.shapeless('infinity:timebomb', ['minecraft:tnt', 'antarchy:rainbow_sugar', 'minecraft:clock']).id('kubejs:infinity/timebomb');
})
