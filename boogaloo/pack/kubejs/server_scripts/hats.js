const $ServerHatUnlocks = Java.loadClass('com.astryxion.hats.common.data.ServerHatUnlocks')
const $HatAdvancements = Java.loadClass('com.astryxion.hats.common.hat.HatAdvancements')
const $HatDataAccess = Java.loadClass('com.astryxion.hats.common.capability.HatDataAccess')
const $HatItem = Java.loadClass('com.astryxion.hats.common.hat.HatItem')
const $HatPacketHandler = Java.loadClass('com.astryxion.hats.common.network.HatPacketHandler')
const $PacketHatUnlocked = Java.loadClass('com.astryxion.hats.common.network.PacketHatUnlocked')
const $PacketSetUnlockedHats = Java.loadClass('com.astryxion.hats.common.network.PacketSetUnlockedHats')
const $PacketSyncHat = Java.loadClass('com.astryxion.hats.common.network.PacketSyncHat')
const $HatItemStack = Java.loadClass('net.minecraft.world.item.ItemStack')
const $HatResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

function unlockHatItems(player) {
  let unlocks = $ServerHatUnlocks.get(player)
  let inventory = player.getInventory()
  let changed = false
  let gainedNew = false
  for (let i = 0; i < inventory.getContainerSize(); i++) {
    let stack = inventory.getItem(i)
    if (stack.isEmpty() || !(stack.getItem() instanceof $HatItem)) continue
    let id = $HatResourceLocation.parse(String(stack.id))
    let isNew = !unlocks.has(player, id)
    unlocks.add(player, id, stack.getCount())
    $HatAdvancements.onUnlockCounts(player, id)
    if (isNew) {
      $HatPacketHandler.sendToPlayer(player, new $PacketHatUnlocked(stack.copy()))
      gainedNew = true
    }
    inventory.setItem(i, $HatItemStack.EMPTY)
    changed = true
  }
  if (!changed) return
  $PacketSetUnlockedHats.send(player)
  if (gainedNew) {
    let data = $HatDataAccess.get(player)
    if (data != null) $HatPacketHandler.sendToPlayer(player, new $PacketSyncHat(data.serializeNBT()))
  }
  inventory.setChanged()
}

PlayerEvents.inventoryChanged(event => {
  if (!(event.item.getItem() instanceof $HatItem)) return
  unlockHatItems(event.player)
})
