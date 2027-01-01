
const FOLLOW_RANGE_CAPS = {
  'celestisynth:traverser': 32,
  'iceandfire:dread_thrall': 32,
  'iceandfire:dread_ghoul': 32,
  'iceandfire:dread_beast': 32,
  'iceandfire:dread_scuttler': 32,
  'iceandfire:dread_knight': 32,
  'iceandfire:dread_lich': 40
}

Object.keys(FOLLOW_RANGE_CAPS).forEach(type => {
  let cap = FOLLOW_RANGE_CAPS[type]
  EntityEvents.spawned(type, event => {
    let attribute = event.entity.getAttribute('minecraft:generic.follow_range')
    if (attribute && attribute.baseValue > cap) attribute.baseValue = cap
  })
})
