const BDA_CUT_ANIMALS = ['bda:chicken', 'bda:sheep']

BDA_CUT_ANIMALS.forEach(type => {
    EntityEvents.spawned(type, event => event.cancel())
})

ServerEvents.recipes(event => {
    event.remove({ id: 'bda:dragon_saddle' })
})
