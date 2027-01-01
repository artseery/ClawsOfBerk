const $DatabankHasAdvancement = Java.loadClass('com.cmdpro.databank.advancement.criteria.HasAdvancementCriteria$HasAdvancementCriteriaInstance')

let pastelGateCache = { manager: null, entries: [] }

function pastelGateEntries(manager) {
  if (pastelGateCache.manager === manager) return pastelGateCache.entries
  let entries = []
  manager.getAllAdvancements().forEach(holder => {
    holder.value().criteria().forEach((name, criterion) => {
      let instance = criterion.triggerInstance()
      if (instance instanceof $DatabankHasAdvancement) entries.push({ holder: holder, name: name, target: instance.advancement() })
    })
  })
  pastelGateCache = { manager: manager, entries: entries }
  return entries
}

PlayerEvents.loggedIn(event => {
  let player = event.player
  let manager = player.getServer().getAdvancements()
  let playerAdvancements = player.getAdvancements()
  let entries = pastelGateEntries(manager)
  for (let i = 0; i < entries.length; i++) {
    let entry = entries[i]
    let progress = playerAdvancements.getOrStartProgress(entry.holder)
    if (progress.isDone()) continue
    let criterionProgress = progress.getCriterion(entry.name)
    if (criterionProgress == null || criterionProgress.isDone()) continue
    let target = manager.get(entry.target)
    if (target != null && playerAdvancements.getOrStartProgress(target).isDone()) playerAdvancements.award(entry.holder, entry.name)
  }
})
