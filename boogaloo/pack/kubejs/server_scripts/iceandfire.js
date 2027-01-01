ServerEvents.recipes(event => {
	event.remove({ output: 'iceandfire:silver_ingot', input: 'iceandfire:silver_nugget' });
	event.remove({ output: 'iceandfire:silver_ingot', type: 'minecraft:blasting' });
	event.remove({ output: 'iceandfire:silver_ingot', type: 'minecraft:smelting' });
	event.shapeless('iceandfire:silver_ingot', Array(9).fill('iceandfire:silver_nugget')).id('integrated_boogaloo:iceandfire/silver_ingot_from_nuggets');
	event.shapeless('9x iceandfire:silver_ingot', ['abyssal_decor:moonsilver_block']).id('integrated_boogaloo:iceandfire/silver_ingot_from_block');
	event.recipes.oritech.pulverizer().itemInputs('iceandfire:shiny_scales').itemOutputs('antarchy:rainbow_sugar').time(100);
	event.recipes.oritech.pulverizer().itemInputs('iceandfire:ectoplasm').itemOutputs('scguns:peal').time(100);
	event.shapeless('pastel:ash', Array(9).fill('#iceandfire:charred_blocks')).id('kubejs:iceandfire/ash_from_charred_blocks');
})
