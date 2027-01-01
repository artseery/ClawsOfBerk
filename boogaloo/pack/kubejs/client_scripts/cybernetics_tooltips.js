if (Platform.isLoaded('createcybernetics')) {
  ItemEvents.modifyTooltips(event => {
    event.add('#createcybernetics:toggleable_cyberware', [
      Text.of('Switch on from the radial menu: ').gray().append(Text.keybind('key.createcybernetics.cyberware_wheel').yellow())
    ])
  })
}
