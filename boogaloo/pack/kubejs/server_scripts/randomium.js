['randomium:randomium_ore', 'randomium:randomium_ore_deepslate', 'randomium:randomium_ore_end'].forEach(ore => {
	BlockEvents.broken(ore, event => {
		if (event.player) event.player.unlockAdvancement('integrated_boogaloo:boogaloo/randomium')
	})
})

const RandomiumGameRules = Java.loadClass('net.minecraft.world.level.GameRules')

EntityEvents.death('integrated_superheroes:witherstorm', event => {
	const storm = event.entity
	if (storm.level.isClientSide()) return
	if (storm.persistentData.getBoolean('randomium_rewarded')) return
	storm.persistentData.putBoolean('randomium_rewarded', true)
	if (!storm.level.getGameRules().getBoolean(RandomiumGameRules.RULE_DOMOBLOOT)) return
	let player = null
	const actual = event.source.actual
	if (actual && actual.isPlayer()) player = actual
	else if (actual && actual.owner && actual.owner.isPlayer && actual.owner.isPlayer()) player = actual.owner
	if (!player) player = storm.level.getNearestPlayer(storm, 512)
	if (player && player.isAlive() && !player.isSpectator()) {
		player.give('randomium:randomium')
		return
	}
	storm.block.popItem('randomium:randomium')
})
