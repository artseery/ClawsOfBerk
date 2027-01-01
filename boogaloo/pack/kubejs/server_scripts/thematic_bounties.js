const THEMATIC_BOUNTIES = {}
for (let id of [
  'thematic:grenade_launcher_criminal', 'thematic:rocket_launcher_criminal'
]) THEMATIC_BOUNTIES[id] = 10
for (let id of [
  'thematic:sniper_criminal'
]) THEMATIC_BOUNTIES[id] = 8
for (let id of [
  'thematic:lmg_criminal'
]) THEMATIC_BOUNTIES[id] = 7
for (let id of [
  'thematic:auto_rifle_criminal'
]) THEMATIC_BOUNTIES[id] = 6
for (let id of [
  'thematic:rifle_criminal'
]) THEMATIC_BOUNTIES[id] = 5
for (let id of [
  'thematic:shotgun_criminal', 'thematic:smg_criminal'
]) THEMATIC_BOUNTIES[id] = 4
for (let id of [
  'thematic:pistol_criminal'
]) THEMATIC_BOUNTIES[id] = 3
for (let id of [
  'thematic:criminal', 'thematic:criminal_strong', 'thematic:criminal_strong_auto_rifle', 'thematic:criminal_strong_crowbar',
  'thematic:criminal_strong_grenade', 'thematic:criminal_strong_grenade_launcher', 'thematic:criminal_strong_knife', 'thematic:criminal_strong_lmg',
  'thematic:criminal_strong_molotov', 'thematic:criminal_strong_pistol', 'thematic:criminal_strong_rifle', 'thematic:criminal_strong_rocket_launcher',
  'thematic:criminal_strong_shotgun', 'thematic:criminal_strong_smg', 'thematic:criminal_strong_sniper', 'thematic:crowbar_criminal',
  'thematic:grenade_criminal', 'thematic:knife_criminal', 'thematic:kryptonian_criminal', 'thematic:molotov_criminal',
  'thematic:penguin_criminal', 'thematic:penguin_criminal_auto_rifle', 'thematic:penguin_criminal_crowbar', 'thematic:penguin_criminal_grenade',
  'thematic:penguin_criminal_grenade_launcher', 'thematic:penguin_criminal_knife', 'thematic:penguin_criminal_lmg', 'thematic:penguin_criminal_molotov',
  'thematic:penguin_criminal_pistol', 'thematic:penguin_criminal_rifle', 'thematic:penguin_criminal_rocket_launcher', 'thematic:penguin_criminal_shotgun',
  'thematic:penguin_criminal_smg', 'thematic:penguin_criminal_sniper', 'thematic:penguin_heavy', 'thematic:penguin_heavy_lmg',
  'thematic:penguin_heavy_shotgun', 'thematic:penguin_strong', 'thematic:penguin_strong_auto_rifle', 'thematic:penguin_strong_crowbar',
  'thematic:penguin_strong_grenade', 'thematic:penguin_strong_grenade_launcher', 'thematic:penguin_strong_knife', 'thematic:penguin_strong_lmg',
  'thematic:penguin_strong_molotov', 'thematic:penguin_strong_pistol', 'thematic:penguin_strong_rifle', 'thematic:penguin_strong_rocket_launcher',
  'thematic:penguin_strong_shotgun', 'thematic:penguin_strong_smg', 'thematic:penguin_strong_sniper', 'thematic:prisoner',
  'thematic:prisoner_crowbar', 'thematic:prisoner_grenade', 'thematic:prisoner_knife', 'thematic:prisoner_molotov',
  'thematic:prisoner_strong', 'thematic:prisoner_strong_crowbar', 'thematic:prisoner_strong_grenade', 'thematic:prisoner_strong_knife',
  'thematic:prisoner_strong_molotov', 'thematic:twoface_criminal', 'thematic:twoface_criminal_auto_rifle', 'thematic:twoface_criminal_crowbar',
  'thematic:twoface_criminal_grenade', 'thematic:twoface_criminal_grenade_launcher', 'thematic:twoface_criminal_knife', 'thematic:twoface_criminal_lmg',
  'thematic:twoface_criminal_molotov', 'thematic:twoface_criminal_pistol', 'thematic:twoface_criminal_rifle', 'thematic:twoface_criminal_rocket_launcher',
  'thematic:twoface_criminal_shotgun', 'thematic:twoface_criminal_smg', 'thematic:twoface_criminal_sniper', 'thematic:twoface_heavy',
  'thematic:twoface_heavy_lmg', 'thematic:twoface_heavy_shotgun', 'thematic:twoface_strong', 'thematic:twoface_strong_auto_rifle',
  'thematic:twoface_strong_crowbar', 'thematic:twoface_strong_grenade', 'thematic:twoface_strong_grenade_launcher', 'thematic:twoface_strong_knife',
  'thematic:twoface_strong_lmg', 'thematic:twoface_strong_molotov', 'thematic:twoface_strong_pistol', 'thematic:twoface_strong_rifle',
  'thematic:twoface_strong_rocket_launcher', 'thematic:twoface_strong_shotgun', 'thematic:twoface_strong_smg', 'thematic:twoface_strong_sniper'
]) THEMATIC_BOUNTIES[id] = 2

EntityEvents.death(event => {
  const dead = event.entity
  if (!dead.isLiving() || dead.isPlayer()) return
  const amount = THEMATIC_BOUNTIES[String(dead.type)]
  if (!amount) return
  const killer = event.source.actual
  if (!killer || !killer.isPlayer()) return
  dead.server.runCommandSilent('antcoin give ' + killer.username + ' ' + amount)
  killer.setStatusMessage(Text.gold('+' + amount + ' AntCoins'))
})
