
const INFERNAL_TAG = 'InfernalMobsMod'
const NOT_INFERNAL = 'notInfernal'

const ULTIMATE_ARMOR = ['antarchy:ultimate_helmet', 'antarchy:ultimate_chestplate', 'antarchy:ultimate_leggings', 'antarchy:ultimate_boots']

const INFERNAL_LOOT = {
  elite: [
    [22, 'antarchy:titanium_nugget', 3, 6],
    [22, 'antarchy:uranium_nugget', 3, 6],
    [15, 'antarchy:raw_titanium', 1, 1],
    [15, 'antarchy:raw_uranium', 1, 1],
    [10, 'minecraft:diamond', 1, 2],
    [8, 'marvel:vibranium_nugget', 2, 4],
    [5, 'minecraft:netherite_scrap', 1, 1],
    [3, ['antarchy:titanium_ingot', 'antarchy:uranium_ingot'], 1, 1]
  ],
  ultra: [
    [20, 'antarchy:titanium_ingot', 1, 3],
    [20, 'antarchy:uranium_ingot', 1, 3],
    [15, 'marvel:vibranium_nugget', 4, 8],
    [12, 'minecraft:diamond', 2, 4],
    [10, 'minecraft:netherite_scrap', 1, 2],
    [8, 'marvel:gold_titanium_ingot', 1, 1],
    [8, 'marvel:vibranium', 1, 1],
    [2, 'antarchy:rainbow_sugar', 1, 1],
    [2, ULTIMATE_ARMOR, 1, 1]
  ],
  infernal: [
    [20, 'antarchy:titanium_ingot', 3, 5],
    [20, 'antarchy:uranium_ingot', 3, 5],
    [15, 'marvel:vibranium', 1, 2],
    [12, 'minecraft:netherite_ingot', 1, 1],
    [10, ['antarchy:titanium_block', 'antarchy:uranium_block'], 1, 1],
    [10, 'antarchy:rainbow_sugar', 1, 1],
    [5, 'marvel:adamantium_ingot', 1, 1],
    [8, ULTIMATE_ARMOR, 1, 1]
  ]
}

function infernalPick(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function infernalRoll(event, table) {
  // KubeJS's Rhino throws "redeclaration" for a const inside a loop body, so the pick is made after the loop.
  let total = 0
  table.forEach(entry => { total += entry[0] })
  let r = Math.random() * total
  let chosen = null
  for (let i = 0; i < table.length && chosen == null; i++) {
    r -= table[i][0]
    if (r < 0) chosen = table[i]
  }
  if (chosen == null) return
  let dropId = Array.isArray(chosen[1]) ? infernalPick(chosen[1]) : chosen[1]
  let dropCount = chosen[2] + Math.floor(Math.random() * (chosen[3] - chosen[2] + 1))
  event.addDrop(Item.of(dropId, dropCount))
}

EntityEvents.drops(event => {
  const mob = event.entity
  const mods = mob.forgePersistentData.getString(INFERNAL_TAG)
  if (!mods || mods == NOT_INFERNAL) return
  if (!event.isRecentlyHit()) return

  const count = mods.trim().split(' ').filter(s => s.length > 0).length
  if (count >= 8) {
    event.addDrop(Item.of('marvel:vibranium', 1))
    for (let i = 0; i < 3; i++) infernalRoll(event, INFERNAL_LOOT.infernal)
  } else if (count >= 5) {
    infernalRoll(event, INFERNAL_LOOT.ultra)
    infernalRoll(event, INFERNAL_LOOT.ultra)
    if (Math.random() < 0.25) infernalRoll(event, INFERNAL_LOOT.ultra)
  } else {
    infernalRoll(event, INFERNAL_LOOT.elite)
  }
})
