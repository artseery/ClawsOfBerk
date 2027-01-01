MoreJS.registerPotionBrewing(event => {
  event.addCustomBrewing(
    Ingredient.of('antarchy:corn'),
    Ingredient.of('minecraft:potion[potion_contents={potion:"minecraft:water"}]'),
    Item.of('antarchy:high_fructose_corn_syrup', 1)
  )
  event.addCustomBrewing(
    Ingredient.of('#antarchy:roots'),
    Ingredient.of('antarchy:high_fructose_corn_syrup'),
    Item.of('antarchy:root_beer', 1)
  )
})
