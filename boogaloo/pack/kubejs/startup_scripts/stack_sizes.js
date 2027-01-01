// Pastel registers the Block of Stardust with a stack size of 1
ItemEvents.modification(event => {
  event.modify('pastel:stardust_block', item => {
    item.maxStackSize = 64
  })
})
