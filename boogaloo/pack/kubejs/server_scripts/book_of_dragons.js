ServerEvents.recipes(event => {
	event.remove({ id: 'bookofdragons:viking_anvil' });
	event.smelting('2x minecraft:iron_ingot', 'bookofdragons:gronckle_iron').xp(0.7).id('integrated_boogaloo:bookofdragons/iron_from_gronckle_iron_smelting');
	event.blasting('2x minecraft:iron_ingot', 'bookofdragons:gronckle_iron').xp(0.7).id('integrated_boogaloo:bookofdragons/iron_from_gronckle_iron_blasting');
});

const BOD_SCALE_ARMOR = {
	monstrousnightmare: 'red',
	hideouszippleback: 'green',
	gronckle: 'bronze',
	whisperingdeath: 'gray',
	deadlynadder: 'blue',
	speed_stinger: 'sapphire',
	terrible_terror: 'copper',
	nightfury: 'black',
	skrill: 'amethyst'
};

ServerEvents.tags('item', event => {
	Object.entries(BOD_SCALE_ARMOR).forEach(([species, color]) => {
		event.add(`integrated_boogaloo:dragon_scale_repair/${color}`, `bookofdragons:${species}_scales`);
	});
});

const BOD_ARMOR_SHAPES = {
	helmet: ['SSS', 'S S'],
	chestplate: ['S S', 'SSS', 'SSS'],
	leggings: ['SSS', 'S S', 'S S'],
	boots: ['S S', 'S S']
};

ServerEvents.recipes(event => {
	Object.entries(BOD_SCALE_ARMOR).forEach(([species, color]) => {
		Object.entries(BOD_ARMOR_SHAPES).forEach(([slot, shape]) => {
			event.shaped(`iceandfire:armor_${color}_${slot}`, shape, { S: `bookofdragons:${species}_scales` })
				.id(`integrated_boogaloo:bookofdragons/armor_${color}_${slot}_from_${species}_scales`);
		});
	});
});

EntityEvents.spawned('bookofdragons:hooligan_drifter', event => event.cancel());

ServerEvents.recipes(event => {
	event.shapeless('bookofdragons:book_of_dragons', ['minecraft:book', '#integrated_boogaloo:dragon_drops']).id('integrated_boogaloo:bookofdragons/book_of_dragons');
});
