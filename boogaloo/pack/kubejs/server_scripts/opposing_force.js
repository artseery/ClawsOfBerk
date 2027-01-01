ServerEvents.recipes(event => {
	const removed = [
		'chitin',
		'power_cell',
		'acid_charge',
		'firing_mechanism',
		'stone_bullet',
		'iron_bullet',
		'precision_bullet',
		'boomstick',
		'lapis_lazuli_sword',
		'lapis_lazuli_pickaxe',
		'lapis_lazuli_axe',
		'lapis_lazuli_shovel',
		'lapis_lazuli_hoe'
	];
	removed.forEach(item => {
		event.remove({ output: `opposing_force:${item}` });
		event.remove({ input: `opposing_force:${item}` });
	});
	['boomstick', 'chitin_lance', 'buzzsaw', 'laser_blade', 'munitions_box', 'crystalized_heart']
		.forEach(id => event.remove({ id: `opposing_force:${id}` }));

	event.shaped('opposing_force:chitin_lance', [
		' C ',
		'CIC',
		' C '
	], {
		C: 'antarchy:chitin',
		I: 'minecraft:iron_sword'
	}).id('kubejs:opposing_force/chitin_lance');

	event.shaped('opposing_force:buzzsaw', [
		' TS',
		'TCT',
		'TT '
	], {
		T: 'antarchy:titanium_ingot',
		S: 'opposing_force:sawblade',
		C: 'oritech:chainsaw'
	}).id('kubejs:opposing_force/buzzsaw');

	event.shaped('opposing_force:laser_blade', [
		' F ',
		'UFU',
		' S '
	], {
		F: 'opposing_force:laser_focus',
		U: 'antarchy:uranium_ingot',
		S: 'antarchy:ultimate_sword'
	}).id('kubejs:opposing_force/laser_blade');

	event.shaped('opposing_force:munitions_box', [
		'FAP',
		'MCB',
		'SGS'
	], {
		F: 'minecraft:firework_rocket',
		A: 'minecraft:arrow',
		P: 'scguns:energy_cell',
		M: 'minecraft:mud',
		C: 'alexscaves:toxic_paste',
		B: 'scguns:advanced_round',
		S: 'minecraft:shulker_shell',
		G: 'minecraft:green_dye'
	}).id('kubejs:opposing_force/munitions_box');

	event.shaped('opposing_force:crystallized_heart', [
		'NGN',
		'BWB',
		'NGN'
	], {
		N: 'minecraft:netherite_scrap',
		G: 'minecraft:ghast_tear',
		B: 'minecraft:blaze_powder',
		W: 'minecraft:nether_wart_block'
	}).id('kubejs:opposing_force/crystallized_heart');
});
