const BOD_SCALES = ['deadlynadder', 'gronckle', 'hideouszippleback', 'monstrousnightmare', 'nightfury', 'skrill', 'speed_stinger', 'terrible_terror', 'whisperingdeath']

RecipeViewerEvents.addInformation('item', e => {
  BOD_SCALES.forEach(species => {
    e.add(`bookofdragons:${species}_scales`, ['Dropped by that dragon and found in its roost. Also crafts dragon scale armor, which shields you from dragon breath.'])
  });
  e.add('bookofdragons:hobgobbler_scales', ['Dropped by the Hobgobbler, a small dragon that turns up near farmland.']);
  e.add('bookofdragons:gronckle_iron', ['Obtained by feeding a tamed Gronckle stone, sand and something hot. It spits the iron out a few minutes later.']);
  ['bookofdragons:cave_roost_map', 'bookofdragons:glade_roost_map', 'bookofdragons:wetland_roost_map', 'bookofdragons:barrens_roost_map', 'bookofdragons:cliff_roost_map', 'bookofdragons:strike_roost_map'].forEach(id => e.add(id, ['Sold by Viking Hooligans. Leads to the nearest roost of that kind.']));
  e.add('bookofdragons:book_of_dragons', ['Sold by Viking Hooligans. Fills in as you meet, tame and bond with each dragon. Use it on a tamed dragon while sneaking to see its details.']);
  e.add('bookofdragons:dragon_whistle', ['Bind it to one tamed dragon, then blow it to call that dragon from far away. Only works outdoors in the Overworld.']);
  e.add('bookofdragons:rattlestaff', ['Commands every dragon bound to it: follow, move, sit or attack.']);
  ['iceandfire:fire_dragon_flesh', 'iceandfire:ice_dragon_flesh', 'iceandfire:lightning_dragon_flesh'].forEach(id => e.add(id, ['Obtained by butchering a hoard dragon of that element. The King and the Queen drop it too. Heals a tamed small dragon.']));
  e.add('iceandfire:dragonscales_black', ['Nightmares in Thoraxis drop it too.']);
  ['iceandfire:armor_red_chestplate', 'iceandfire:armor_green_chestplate', 'iceandfire:armor_bronze_chestplate', 'iceandfire:armor_gray_chestplate', 'iceandfire:armor_blue_chestplate', 'iceandfire:armor_sapphire_chestplate', 'iceandfire:armor_copper_chestplate', 'iceandfire:armor_black_chestplate', 'iceandfire:armor_amethyst_chestplate', 'iceandfire:armor_electric_chestplate', 'iceandfire:armor_white_chestplate', 'iceandfire:armor_silver_chestplate'].forEach(id => e.add(id, ['Each piece of dragon scale armor blocks a quarter of any dragon\'s breath. A full set shrugs it off.']));
})
