component(component => {
    component.cooldown();
    component.traits({ affinity: { kind: "weakness", element: "kryptonite", level: 3 } });
    component.on("tick", { every: 1 }, tick => {
        tick.store("kryptonite_near", { value: 0 });
        tick.when({ heldItem: "thematic:kryptonite" }, held => held.store("kryptonite_near", { value: 1 }));
        tick.when({ heldItem: "alexscaves:uranium" }, held => held.store("kryptonite_near", { value: 1 }));
        tick.when({ heldItem: "alexscaves:uranium_shard" }, held => held.store("kryptonite_near", { value: 1 }));
        tick.targets("around", { entity: "minecraft:player", hittable: false }, player => {
            player.when({ target: { heldItem: "thematic:kryptonite" } }, held => held.store("kryptonite_near", { value: 1 }));
            player.when({ target: { heldItem: "alexscaves:uranium" } }, held => held.store("kryptonite_near", { value: 1 }));
            player.when({ target: { heldItem: "alexscaves:uranium_shard" } }, held => held.store("kryptonite_near", { value: 1 }));
        });
        tick.when({ number: { of: "$kryptonite_near", atLeast: tuned("when_at_least") } }, sick => {
            sick.damage({ who: "self", damage: tuned("hit_damage") });
            sick.selfEffect("minecraft:weakness", { duration: tuned("weakness_duration"), amplifier: tuned("weakness_amplifier") });
            sick.selfEffect("minecraft:slowness", { duration: tuned("slowness_duration"), amplifier: tuned("slowness_amplifier") });
            sick.selfEffect("minecraft:nausea", { duration: tuned("nausea_duration"), amplifier: tuned("nausea_amplifier") });
            sick.selfEffect("minecraft:mining_fatigue", { duration: tuned("mining_fatigue_duration"), amplifier: tuned("mining_fatigue_amplifier") });
            sick.notify("effect.kryptonite", { color: "green" });
        });
    });
    component.on("damaged", { attacker: { alive: true } }, hit => {
        hit.targets("attacker", {}, attacker => {
            attacker.when({ target: { heldTrait: "kryptonite" } }, blade => {
                blade.when({ chance: tuned("when_chance") }, weak => weak.selfEffect("minecraft:weakness", { duration: tuned("weakness_duration_2"), amplifier: tuned("weakness_amplifier_2") }));
                blade.when({ chance: tuned("when_chance_2") }, slow => slow.selfEffect("minecraft:slowness", { duration: tuned("slowness_duration_2"), amplifier: tuned("slowness_amplifier_2") }));
                blade.when({ chance: tuned("when_chance_3") }, sick => sick.selfEffect("minecraft:nausea", { duration: tuned("nausea_duration_2"), amplifier: tuned("nausea_amplifier_2") }));
                blade.when({ chance: tuned("when_chance_4") }, poisoned => poisoned.selfEffect("minecraft:poison", { duration: tuned("poison_duration"), amplifier: tuned("poison_amplifier") }));
                blade.when({ chance: tuned("when_chance_5") }, held => held.selfEffect("thematic:immobile", { duration: tuned("immobile_duration"), amplifier: tuned("immobile_amplifier") }));
            });
            attacker.when({ target: { emptyHand: "main", has: "kryptonite_knuckles" } }, fist => {
                fist.when({ chance: tuned("when_chance_6") }, drained => {
                    drained.selfEffect("minecraft:weakness", { duration: tuned("weakness_duration_3"), amplifier: tuned("weakness_amplifier_3") });
                    drained.selfEffect("minecraft:slowness", { duration: tuned("slowness_duration_3"), amplifier: tuned("slowness_amplifier_3") });
                    drained.selfEffect("minecraft:nausea", { duration: tuned("nausea_duration_3"), amplifier: tuned("nausea_amplifier_3") });
                }, glanced => {
                    glanced.damage({ who: "self", damage: fromEvent("amount", 0.25) });
                });
            });
        });
    });
});
