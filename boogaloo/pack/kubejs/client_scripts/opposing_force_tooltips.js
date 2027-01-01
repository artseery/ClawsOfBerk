ItemEvents.modifyTooltips(event => {
  const ammo = (item, line) => event.add(item, Text.of(line).gray())
  const rounds = 'Fires Compact Copper Rounds, Standard Copper Rounds or Advanced Rounds'

  ammo('opposing_force:crackshot', rounds)
  ammo('opposing_force:jaeger', rounds)
  ammo('opposing_force:gorloff', rounds)
  ammo('opposing_force:blaster', 'Fires Plasma Cells')
  ammo('opposing_force:scatter_blaster', 'Fires Plasma Cells')
  ammo('opposing_force:tri_blaster', 'Fires Plasma Cells')
  ammo('opposing_force:leitmotif', 'Fires Mud')
})
