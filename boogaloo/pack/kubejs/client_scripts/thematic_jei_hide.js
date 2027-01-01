RecipeViewerEvents.removeEntries('item', e => {
  e.remove('thematic:kryptonite')
  e.remove('thematic:kryptonite_ore')
  e.remove('thematic:deepslate_kryptonite_ore')

  e.remove(/^thematic:(steve|alex|toby|herobrine)(t\d+)?$/)
  e.remove('thematic:steve_sword')
  e.remove('thematic:herobrinesword')

  e.remove('thematic:vision_chip')
  e.remove('thematic:cosmic_debris')
  e.remove('thematic:cosmic_debris_block')

  e.remove(/^thematic:(white|orange|magenta|light_blue|yellow|lime|pink|gray|light_gray|cyan|purple|blue|brown|green|red|black)_(concrete_door|concrete_slab|concrete_stairs|couch|frosted_glass|frosted_glass_pane|frosted_glass_slab|frosted_glass_stairs|shingle_slab|shingle_stairs|shingles|stained_glass_slab|stained_glass_stairs|stocking|terracotta_slab|terracotta_stairs|wool_slab|wool_stairs)$/)
  e.remove(/^thematic:(oak|spruce|birch|jungle|acacia|dark_oak|mangrove|cherry|bamboo|crimson|warped|charred|driftwood|willow)_(bench|bookshelf|bookshelf_door|chair|crate|panel|picket_fence|pillar|table)$/)
  e.remove(/^thematic:(stripped_)?(charred|driftwood|willow)_[a-z_]+$/)

  e.remove(/^thematic:(data_core_\d+k|storage_drive_\d+k|dispatch_port|intake_port|intake_hopper|output_hopper|fabricator|field_terminal|storage_link|terminal_link|construction_projector)$/)
  e.remove(/^thematic:hydra_[a-z_]+_spawn_egg$/)
  e.remove(/^thematic:cover_[a-z0-9_]+$/)
  e.remove(/^thematic:poster_[a-z0-9_]+$/)
  e.remove(/^thematic:(air_place|build_to_me|bulk|capacity|grid|network|parallel|range|speed|surface|tag_filter)_card$/)
})
