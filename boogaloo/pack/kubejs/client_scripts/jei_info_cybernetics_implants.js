if (Platform.isLoaded('createcybernetics')) {
  RecipeViewerEvents.addInformation('item', e => {
    const cc = id => `createcybernetics:${id}`;
    e.add('boogaloo_core:adamantium_mantis_blade', ['Only cuts with no weapon in either hand. Put one in each cyberarm and the damage adds up.']);
    e.add('boogaloo_core:potato_battery_implant', ['Poisonous Potatoes give twice the charge of baked ones, and golden ones fill it up. You can still eat with dead cyberarms, so a potato gets them moving again.']);
    e.add(cc('boneupgrades_sandevistan'), ["Kicks in by itself when you sprint while it's switched on. Using it again before the cooldown ends can cost up to a quarter of your max health."]);
    e.add(cc('brainupgrades_kerenzikov'), ["Can't dodge fire, falls, explosions or lightning. Won't work alongside a Sandevistan or Berserk."]);
    e.add(cc('legupgrades_ocelotpaws'), ["Sneak as well and you're even harder to notice."]);
  });
}
