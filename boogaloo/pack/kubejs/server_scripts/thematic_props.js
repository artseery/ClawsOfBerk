ServerEvents.tags('item', event => {
  event.add('integrated_boogaloo:pizzas', [
    'refurbished_furniture:cooked_meatlovers_pizza',
    'refurbished_furniture:cooked_vegetable_pizza',
    'netherexp:nether_pizza'
  ])
  event.add('integrated_boogaloo:car_wheels', [
    'mts:mtsofficialpack.wheelhuge',
    'mts:mtsofficialpack.wheellarge',
    'mts:mtsofficialpack.wheellarge_chain',
    'mts:mtsofficialpack.wheellarge_gold',
    'mts:mtsofficialpack.wheellarge_goth',
    'mts:mtsofficialpack.wheellarge_holering',
    'mts:mtsofficialpack.wheellarge_holes',
    'mts:mtsofficialpack.wheellarge_legacy',
    'mts:mtsofficialpack.wheellarge_police',
    'mts:mtsofficialpack.wheellarge_rusty',
    'mts:mtsofficialpack.wheellarge_spokes',
    'mts:mtsofficialpack.wheellarge_spokes2',
    'mts:mtsofficialpack.wheellarge_spokescopper',
    'mts:mtsofficialpack.wheellarge_whiterim',
    'mts:mtsofficialpack.wheellarge_whitewall',
    'mts:mtsofficialpack.wheelmedium',
    'mts:mtsofficialpack.wheelmedium_legacy',
    'mts:mtsofficialpack.wheelsmall',
    'mts:mtsofficialpack.wheelsmall_legacy',
    'mts:oamp.wheeloffroad_default',
    'mts:oamp.wheelvintage_mint',
    'mts:oamp.wheelvintage_police',
    'mts:oamp.wheelvintage_sinty',
    'mts:oamp.wheelbussy',
    'mts:oamp.wheeloffroad_cream',
    'mts:oamp.wheeloffroad_gray',
    'mts:oamp.wheeloffroad_jadegreen',
    'mts:oamp.wheeloffroad_orange',
    'mts:oamp.wheeloffroad_peach',
    'mts:oamp.wheeloffroad_red',
    'mts:oamp.wheeloffroad_salmon',
    'mts:oamp.wheeloffroad_skyblue',
    'mts:oamp.wheeloffroad_white',
    'mts:oamp.wheeloffroad_yellow',
    'mts:oamp.wheelsport',
    'mts:oamp.wheelsport_4spoke',
    'mts:oamp.wheelsport_4spoke_golden',
    'mts:oamp.wheelsport_6spoke',
    'mts:oamp.wheelsport_6spoke_golden',
    'mts:oamp.wheelsport_dbline',
    'mts:oamp.wheelsport_dbline_golden',
    'mts:oamp.wheelsport_golden',
    'mts:oamp.wheelsport_twist',
    'mts:oamp.wheelsport_twist_golden',
    'mts:oamp.wheelvintage_blue',
    'mts:oamp.wheelvintage_brown',
    'mts:oamp.wheelvintage_darkblue',
    'mts:oamp.wheelvintage_darkbrown',
    'mts:oamp.wheelvintage_darkgray',
    'mts:oamp.wheelvintage_darkjadegreen',
    'mts:oamp.wheelvintage_darklime',
    'mts:oamp.wheelvintage_darkmint',
    'mts:oamp.wheelvintage_darkpeach',
    'mts:oamp.wheelvintage_darkpink',
    'mts:oamp.wheelvintage_darkpurple',
    'mts:oamp.wheelvintage_darkred',
    'mts:oamp.wheelvintage_darksalmon',
    'mts:oamp.wheelvintage_darkseagreen',
    'mts:oamp.wheelvintage_darkskyblue',
    'mts:oamp.wheelvintage_gray',
    'mts:oamp.wheelvintage_jadegreen',
    'mts:oamp.wheelvintage_peach',
    'mts:oamp.wheelvintage_pink',
    'mts:oamp.wheelvintage_purple',
    'mts:oamp.wheelvintage_red',
    'mts:oamp.wheelvintage_salmon',
    'mts:oamp.wheelvintage_seagreen',
    'mts:oamp.wheelvintage_sintblack',
    'mts:oamp.wheelvintage_skyblue'
  ])
})

ServerEvents.recipes(event => {
  for (let id of ['chemistry_set', 'flask_set', 'periodic_table']) {
    event.replaceInput({ id: `integrated_superheroes:thematic/${id}` }, 'minecraft:fermented_spider_eye', 'alexscaves:toxic_paste')
  }

  event.remove({ id: 'thematic:pizza_box' })
  event.shaped('thematic:pizza_box', [
    'PPP',
    'PZP',
    'PPP'
  ], {
    P: 'minecraft:paper',
    Z: '#integrated_boogaloo:pizzas'
  }).id('integrated_boogaloo:thematic/pizza_box')

  event.remove({ id: 'thematic:tire_stack' })
  event.shaped('4x thematic:tire_stack', [
    'W',
    'W',
    'W'
  ], {
    W: '#integrated_boogaloo:car_wheels'
  }).id('integrated_boogaloo:thematic/tire_stack')

  event.remove({ id: 'thematic:popcorn_box' })
  event.shaped('2x thematic:popcorn_box', [
    'SPS',
    'SCS',
    'SPS'
  ], {
    S: 'iceandfire:silver_ingot',
    P: 'antarchy:popcorn',
    C: 'minecraft:ender_chest'
  }).id('integrated_boogaloo:thematic/popcorn_box')

  event.remove({ id: 'thematic:soda_machine' })
  event.shaped('thematic:soda_machine', [
    'IRI',
    'SSS',
    'III'
  ], {
    I: 'minecraft:iron_ingot',
    R: 'minecraft:red_concrete',
    S: 'alexscaves:purple_soda_bottle'
  }).id('integrated_boogaloo:thematic/soda_machine')

  event.remove({ id: 'thematic:stackable_tea_cups' })
  event.shaped('4x thematic:stackable_tea_cups', [
    'FT',
    'FF'
  ], {
    F: 'minecraft:flower_pot',
    T: 'abyssal_decor:cinnamon_tea'
  }).id('integrated_boogaloo:thematic/stackable_tea_cups')

  event.remove({ id: 'thematic:stackable_wine_bottles' })
  event.shaped('4x thematic:stackable_wine_bottles', [
    'GW',
    'GG'
  ], {
    G: 'minecraft:green_stained_glass',
    W: 'pastel:jade_wine'
  }).id('integrated_boogaloo:thematic/stackable_wine_bottles')

  event.remove({ id: 'thematic:tony_stark_heart' })
  event.shaped('thematic:tony_stark_heart', [
    'GGG',
    'GRG',
    'AAA'
  ], {
    G: 'minecraft:glass',
    R: 'marvel:palladium_arc_reactor',
    A: 'minecraft:polished_andesite'
  }).id('integrated_boogaloo:thematic/tony_stark_heart')

  event.remove({ id: 'thematic:avengers_painting' })
  event.shaped('thematic:avengers_painting', [
    'PPP',
    'BRC',
    'PPP'
  ], {
    P: 'minecraft:painting',
    B: 'minecraft:bow',
    R: 'marvel:palladium_arc_reactor',
    C: 'marvellegacy:cloth_blue'
  }).id('integrated_boogaloo:thematic/avengers_painting')

  event.remove({ id: 'thematic:batfamily_painting' })
  event.shaped('thematic:batfamily_painting', [
    'PPP',
    'LLL',
    'PPP'
  ], {
    P: 'minecraft:painting',
    L: 'thematic:batman_logo'
  }).id('integrated_boogaloo:thematic/batfamily_painting')

  event.remove({ id: 'thematic:arrowfamily_painting' })
  event.shaped('thematic:arrowfamily_painting', [
    'PPP',
    'AAA',
    'PPP'
  ], {
    P: 'minecraft:painting',
    A: 'minecraft:arrow'
  }).id('integrated_boogaloo:thematic/arrowfamily_painting')

  event.remove({ id: 'thematic:chimichanga' })

  event.remove({ id: 'thematic:guide_book' })
  event.shapeless('thematic:guide_book', [
    'minecraft:book',
    'marvellegacy:cloth_white'
  ]).id('integrated_boogaloo:thematic/guide_book')

  event.remove({ id: 'thematic:black_paper_box' })
  event.shapeless('thematic:black_paper_box', [
    'thematic:paper_box',
    'minecraft:black_dye'
  ]).id('integrated_boogaloo:thematic/black_paper_box')

  event.remove({ id: 'thematic:polaroid_camera' })
  event.shaped('thematic:polaroid_camera', [
    'IGI',
    'UPU'
  ], {
    I: 'minecraft:iron_ingot',
    G: 'minecraft:black_stained_glass_pane',
    U: 'oritech:processing_unit',
    P: 'thematic:polaroid_photos'
  }).id('integrated_boogaloo:thematic/polaroid_camera')

  event.remove({ id: 'thematic:signal_relay' })
  event.shaped('thematic:signal_relay', [
    'IEI',
    'RUR',
    'IRI'
  ], {
    I: 'minecraft:iron_ingot',
    E: 'minecraft:ender_pearl',
    R: 'minecraft:redstone',
    U: 'oritech:processing_unit'
  }).id('integrated_boogaloo:thematic/signal_relay')

  event.remove({ id: 'thematic:core_array' })
  event.shaped('thematic:core_array', [
    'IDI',
    'DUD',
    'III'
  ], {
    I: 'minecraft:iron_ingot',
    D: 'minecraft:diamond',
    U: 'oritech:processing_unit'
  }).id('integrated_boogaloo:thematic/core_array')

  event.remove({ id: 'thematic:red_wall_light' })
  event.shaped('thematic:red_wall_light', [
    ' B ',
    'BRB',
    ' B '
  ], {
    B: 'minecraft:polished_blackstone',
    R: 'minecraft:redstone'
  }).id('integrated_boogaloo:thematic/red_wall_light')

  event.remove({ id: 'thematic:space_trapdoor' })
  event.shaped('2x thematic:space_trapdoor', [
    'TIT',
    'TTT'
  ], {
    T: 'antarchy:titanium_ingot',
    I: 'minecraft:iron_trapdoor'
  }).id('integrated_boogaloo:thematic/space_trapdoor')

  event.remove({ id: 'thematic:space_door' })
  event.shaped('3x thematic:space_door', [
    'TT',
    'TD',
    'TT'
  ], {
    T: 'antarchy:titanium_ingot',
    D: 'minecraft:iron_door'
  }).id('integrated_boogaloo:thematic/space_door')

  event.remove({ id: 'thematic:steel_sheetmetal' })
  event.stonecutting('thematic:steel_sheetmetal', 'antarchy:titanium_block').id('integrated_boogaloo:thematic/steel_sheetmetal')

  event.remove({ id: 'thematic:iron_sheetmetal' })
  event.stonecutting('thematic:iron_sheetmetal', 'minecraft:iron_block').id('integrated_boogaloo:thematic/iron_sheetmetal')

  event.remove({ id: 'thematic:tile_block' })
  event.stonecutting('thematic:tile_block', 'minecraft:quartz_block').id('integrated_boogaloo:thematic/tile_block')

  event.remove({ id: 'thematic:garage_plating' })
  event.stonecutting('thematic:garage_plating', 'minecraft:iron_ingot').id('integrated_boogaloo:thematic/garage_plating')

  event.remove({ id: 'thematic:manhole_cover' })
  event.shaped('2x thematic:manhole_cover', [
    ' I ',
    'I I',
    ' I '
  ], {
    I: 'minecraft:iron_ingot'
  }).id('integrated_boogaloo:thematic/manhole_cover')

  event.remove({ id: 'thematic:iron_crate' })
  event.shaped('thematic:iron_crate', [
    ' I ',
    'IBI',
    ' I '
  ], {
    I: 'minecraft:iron_ingot',
    B: 'minecraft:barrel'
  }).id('integrated_boogaloo:thematic/iron_crate')

  event.remove({ id: 'thematic:cage_block' })
  event.shaped('2x thematic:cage_block', [
    'BBB',
    'B B',
    'BBB'
  ], {
    B: 'minecraft:iron_bars'
  }).id('integrated_boogaloo:thematic/cage_block')
})
