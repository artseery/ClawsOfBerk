RecipeViewerEvents.addInformation('item', e => {
  e.add('opposing_force:laser_focus', ['Dropped by Dicers, located in the Magnetic Caves, Nightmare Wastes and Dream Dunes of Thoraxis.']);
  e.add('opposing_force:sawblade', ['Dropped by Terrors, located in the Dream Dunes and Vortex Expanse of Thoraxis.']);
  e.add('opposing_force:terror_leg', ['Dropped by Terrors that have grown their legs.']);
  e.add('alexscaves:toxic_paste', ['Also dropped by Gushers, located in the Toxic Caves of Cavaryn.']);
  e.add('opposing_force:mystic_pot', ['Dropped by Motifs, located around the ruins hanging in the Dream Dunes of Thoraxis.']);
  e.add('opposing_force:fiery_carapace', ['A rare drop from Scorchers, located in the Nightmare Wastes of Thoraxis.']);
  [
    'emerald_mask',
    'emerald_chestplate',
    'emerald_leggings',
    'emerald_boots',
    'emerald_sword',
    'emerald_pickaxe',
    'emerald_axe',
    'emerald_shovel',
    'emerald_hoe'
  ].forEach(id => e.add(`opposing_force:${id}`, ['Obtained from rare Wandering Trader deals, old treasure chests and Lucky Blocks. Grants bonus experience.']));
  e.add('opposing_force:pot_of_green', ['Obtained from a rare Wandering Trader deal.']);
});
