if (Platform.isLoaded('createcybernetics')) {
  RecipeViewerEvents.addInformation('item', e => {
    const cc = id => `createcybernetics:${id}`;
    const arms = [];
    const legs = [];
    ['left', 'right'].forEach(side => ['', '_copperplated', '_ironplated', '_goldplated'].forEach(plate => {
      arms.push(cc(`basecyberware_${side}arm${plate}`));
      legs.push(cc(`basecyberware_${side}leg${plate}`));
    }));
    e.add([cc('basecyberware_cybereyes')].concat(arms, legs), ['Goes dead without power. Install a generator like a Metabolic Converter or Solarskin in the same surgery.']);
    e.add(cc('heartupgrades_cyberheart'), ['Hurts you without power. Install a generator like a Metabolic Converter in the same surgery.']);
    e.add('#createcybernetics:toggleable_cyberware', ['Does nothing until you switch it on from the radial menu, opened with Shift + I.']);
    e.add(cc('surgery_table'), ['Put implants in its slots, then sneak and use it with both hands empty to lie down. The Ripper in a Ripper Clinic operates on whoever lies on its clinic table, for 3 Emeralds per implant.']);
    e.add([cc('robosurgeon'), cc('surgery_chamber')], ['The Robosurgeon goes directly on top of a Surgery Chamber and needs energy from a cable or generator, since a redstone signal does nothing. Step inside and close the doors to start.']);

    e.add(arms, ['Mantis Blades, Retractable Claws, Heavy Knuckles, the Quickdraw Flywheel, Drillfist, Pneumatic Wrist and Ripper Claw all mount on a cyberarm.']);
    e.add(legs, ['Ankle Bracers, Ocelot Paws, Pneumatic Calves, Calf Propellers and the Metal Detector all mount on a cyberleg.']);
    e.add(cc('basecyberware_linearframe'), ['Replaces your skeleton. You get 4 extra hearts and no knockback but walk slower, and it needs power or you\'re left weak and slow. The Spinal Injector needs one.']);
    e.add(cc('organsupgrades_dualisticconverter'), ['Makes 25 energy a tick with no fuel, enough to run two cyberlimbs by itself. You can only have one of these or a Magic Catalyst.']);
    e.add(cc('organsupgrades_magiccatalyst'), ['Makes 100 energy a tick with no fuel. You can only have one of these or a Dualistic Converter.']);
    e.add(cc('organsupgrades_liverfilter'), ['Doesn\'t block Poison or Weakness if you also have an Immunosuppressor.']);
    e.add('#createcybernetics:skill_shards', ['Obtained from mineshaft chests. Red ones also turn up in trial chamber vaults.']);
    e.add('#createcybernetics:quickhack_shards', ['Obtained from lab chests, netrunner hideouts and cyberspace Data Caches. Blank until a program is compiled onto it at a terminal.']);
    e.add(cc('machine_casing'), ['Twelve of them around a block of redstone form a Server Tower. Put a computer on the front casing, open its Terminal, insert a Netrunner\'s Kit disk and type jackin to enter cyberspace.']);
    e.add(cc('link_cable'), ['Hold it while jacking in from the terminal on a Server Tower. You also need a Coaxial Port implant.']);
    e.add(Item.of('antos:floppy_disk', '[antos:floppy_disk="integrated_boogaloo:netrunner_kit"]'), ['Insert it into a computer on a Server Tower to unlock the jackin command in its Terminal.']);
  });
}
