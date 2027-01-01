EntityEvents.spawned('witchery:nightmare', event => {
  const entity = event.entity
  if (entity.y < 0 && entity.level.dimension == 'antarchy:thoraxis') event.cancel()
})
