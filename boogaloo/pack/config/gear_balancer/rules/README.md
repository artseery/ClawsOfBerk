# Gear Balancer rule files

Rules live in `config/gear_balancer/rules/*.json`. Every `.json` file there is read in name order, on server start, on `/reload` and on `/gearbalancer reload`. The in-game screen saves its edits to `editor.json`. Any other file can be written by hand, by a script or by an AI, in the same format. The mod copies this guide into that folder as `README.md` on each server start, so keep notes in other files.

To change values without opening the screen: add or edit a rule in a `.json` file in that folder, then run `/gearbalancer reload` or restart. `/gearbalancer check` lists mistakes by file and line. Item ids show in game with F3+H. Attribute ids are full names, like `minecraft:generic.attack_damage`.

```json
{
  "format": 1,
  "rules": [
    {
      "id": "ultimate_tools_0.8",
      "note": "Ultimate line down a step",
      "select": { "items": ["antarchy:ultimate_sword", "antarchy:ultimate_axe"] },
      "change": { "attribute": "minecraft:generic.attack_damage", "slot": "mainhand", "op": "scale_shown", "value": 0.8 },
      "was": { "antarchy:ultimate_sword": 100 }
    }
  ]
}
```

## Coming from Attribute Setter

The change part uses the same words as an Attribute Setter entry: `attribute`, `value` and `slot`. The difference is the wrapper. Attribute Setter keys a file by item id. Here each rule says which items it picks in `select`, so one rule can cover a mod, a tag or a name pattern, not just one item.

Attribute Setter, `config/attributesetter/swords.json`:

```json
{
  "minecraft:diamond_sword": [
    { "attribute": "minecraft:generic.attack_damage", "value": 2, "operation": "ADDITION", "slot": "mainhand" }
  ]
}
```

The same change here, in any `.json` file in `config/gear_balancer/rules/`:

```json
{
  "format": 1,
  "rules": [
    {
      "id": "diamond_sword_damage",
      "select": { "items": ["minecraft:diamond_sword"] },
      "change": { "attribute": "minecraft:generic.attack_damage", "value": 2, "op": "add", "slot": "mainhand" }
    }
  ]
}
```

| Attribute Setter `operation` | `op` here |
| --- | --- |
| `ADDITION` or `ADD_VALUE` | `add` |
| `MULTIPLY_BASE` or `ADD_MULTIPLIED_BASE` | `multiply_base` |
| `MULTIPLY_TOTAL` or `ADD_MULTIPLIED_TOTAL` | `multiply_total` |
| `BASE` | `set_raw` |

Most of the time `set_shown` is easier than any of these: give the number the tooltip should show and the mod works out the rest.

Moving over: the screen's menu imports every file in `config/attributesetter/` into the draft, and `attributeslib:` attributes are renamed to `apothic_attributes:` on the way. It can also export the current values as Attribute Setter files, to `gear_balancer/exports/attributesetter/` in the game folder. Both mods can run together. Gear Balancer applies after Attribute Setter, so `set_shown` here wins and `add` adds on top of what Attribute Setter did.

## Select

All parts given must match. `items` (list of ids), `mod`, `tag` (with or without `#`), `regex` (whole item id), `kind` (melee, tool, armor, animal_armor, shield, ranged, gun, food, potion, dyeable, fire_resistant), `component` (default component ids, all must be there), and `except` (another select). `enchanted` (true or false) and `stack_component` check the stack itself and work only with attribute changes.

## Change

One object or a list. Either `attribute` or `field`.

| Attribute op | Does |
| --- | --- |
| `set_shown` | Makes the tooltip number this value. Keeps the item's own multipliers |
| `scale_shown` | Multiplies the tooltip number |
| `add` | Adds to the item's own line, so the tooltip stays one line |
| `multiply_base`, `multiply_total` | Adds a multiplier modifier |
| `set_raw` | Replaces the item's modifiers for that attribute with one raw amount (Attribute Setter's `BASE`) |
| `remove` | Removes the item's modifiers for that attribute |
| `depends_on` | Adds `value` times the item's own part of the `from` attribute |
| `convert` | Moves the item's own part of this attribute into the `to` attribute, times `value` |

`operation` picks which kind of modifier `set_shown`, `scale_shown` and `add` work on: `add_value` (the default), `add_multiplied_base` or `add_multiplied_total`. The old names `addition`, `multiply_base` and `multiply_total` work too. With a multiplied operation the value is a share, so `0.15` is +15%, and the change works on the sum of the item's modifiers of that kind for that attribute. For example `{"attribute": "irons_spellbooks:spell_power", "op": "set_shown", "operation": "add_multiplied_base", "value": 0.25}` makes a staff give +25% spell power. If the item has no modifier of that kind, `set_shown` and `add` add one and `scale_shown` does nothing. In the screen, `%` columns are these sums and can be typed into like any other cell.

`modifier_id` names the modifier, like `"mypack:fire_bonus"` (no namespace means `minecraft:`). The change then works on that modifier only, and adds it if the item does not have it. It works with `set_shown`, `scale_shown`, `add`, `set_raw`, `multiply_base`, `multiply_total` and `remove`. Leave it out and Gear Balancer makes one from the rule id, the change number and the slot. The same id on two items worn at once counts once, so give each slot its own id.

`slot`: `mainhand`, `offhand`, `head`, `chest`, `legs`, `feet`, `body`, `hand`, `armor`, `any`, `curio` (every Curios slot) or `curio:<slot>` (one Curios slot, like `curio:ring`). On Fabric 1.21.1 these are Accessories slots, with the same names. Leave it out to use the slot the item already uses. Curios a player is wearing update on reload.

| Field | Ops |
| --- | --- |
| `max_damage` | `set`, `multiply`, `offset`, `remove` |
| `max_stack_size` | `set`, `multiply`, `offset`. An item with durability stays at 1. An item that stacks only gets durability from a rule if its stack size is also set to 1 |
| `fire_resistant` | `set` with `true` or `false`, `remove` |
| `food` | `remove` |
| `food.nutrition`, `food.saturation`, `food.eat_seconds` | `set`, `multiply`, `offset` |
| `food.always_edible` | `set` with `true` or `false` |
| `food.effect` | `add` with `effect`, `duration` (ticks), `amplifier`, `value` (chance, default 1); `remove` with `effect` |
| `food.leftover` | `set` with `item`, `remove` |
| `tooltip` | `add` with `text` and optional `line`; `replace` with `match` (regex) and `text`; `remove` with `match` |
| `arrow.damage` | `set`, `multiply`, `offset`. The arrow's base damage (a plain arrow is 2) |
| `bow.full_draw` | `set`, `multiply`, `offset`. Full-draw damage with the bow's usual arrow; every arrow it fires changes by the same share. Works for every bow or crossbow that shows a number on the Ranged tab |
| `trident.damage` | `set`, `multiply`, `offset`. Thrown trident damage before enchantments (vanilla 8) |
| `tool.speed` | `set`, `multiply`, `offset`. The tool's best mining speed; its other mining speeds change by the same share. The item itself carries the new speed, so other mods show it too |
| `tool.tier` | `set` with 0 wooden, 1 stone, 2 iron, 3 diamond, 4 netherite. Which blocks drop when mined |

### Scorched Guns fields

These need Scorched Guns. Values are in Scorched Guns' own units, the same as its gun files. TaCZ and Point Blank guns are shown but cannot be changed, and `kind: gun` matches only Scorched Guns.

| Field | Ops | Unit |
| --- | --- | --- |
| `gun.damage` | `set`, `multiply`, `offset` | Damage per trigger pull, before Scorched Guns' `globalDamageMultiplier`. Other ammo types of the gun change by the same ratio |
| `gun.rate` | `set`, `multiply`, `offset` | Ticks between shots, at least 1 |
| `gun.pellets` | `set`, `multiply`, `offset` | Projectiles per shot, at least 1. The damage is split across them |
| `gun.armor_pen` | `set`, `multiply`, `offset` | Armor pen |
| `gun.spread` | `set`, `multiply`, `offset` | Spread in degrees |
| `gun.crit_chance` | `set`, `multiply`, `offset` | 0 to 1 |

The table shows shot damage after the multiplier and shots a second. Typing in those cells converts back: on Boogaloo (multiplier 2.5), typing 75 in Shot damage writes `gun.damage` 30. Example: [examples/job-c-guns.json](examples/job-c-guns.json).

## Mobs, blocks and recipes

A rule selects one kind: items, mobs, blocks or recipes.

**Mobs:** select with `entity` (ids or `*`), `category`, `hostile`, plus `mod`, `tag`, `regex`, `except`.

| Mob change | Does |
| --- | --- |
| `set_base`, `scale_base`, `offset_base` | Changes the base value |
| `add`, `multiply_base`, `multiply_total` | Adds a modifier |
| `copy` with `from`, `source` (base or final) | Sets this attribute's base to `value` times the source |
| `inject` with `from`, `source` | Adds `value` times the source as a modifier |
| field `explosion_power` | set, multiply, offset (creepers) |
| field `removal`, op `remove` | The mob does not join the world |
| field `limit`, op `set` | World-wide count, with `group`, `broadcast`, `message` |

Links that make a loop are refused. Other mods can add named sources and targets through `GearBalancerApi`.

**Blocks:** select with `blocks` (ids or `*`), plus `mod`, `tag`, `regex`. Fields `hardness`, `blast_resistance` (set, multiply, offset), `mining_speed` (set, multiply), `placed` (replace with `block`, or remove). `placed` changes the world, needs `allow_world_changes` in `server.json`, and cannot be undone.

**Recipes:** select with `recipes`, `recipe_type`, `result`, `ingredient`. Fields `recipe` (remove), `ingredient` (replace, `from` and `to`, ids or `#tags`), `result` (replace, `item`, optional count as `value`).

**Items, removal and limits:** field `removal` with `hide` (creative tabs and search) or `remove` (also loot, trades and recipes), and `purge: true` to delete it from inventories. Field `limit` (set) with `group`, `broadcast`, `message`.

## Order

`priority` (on a rule or the file, default 0) runs higher later. Then broad rules (mod, tag, regex) before item rules, then file order. A later `set_shown` on the same stat wins.

## Was and drift

`was` holds the shown value before the rule. If the value before the rule is different, `/gearbalancer check` lists it as drift and the rule still applies. That is how a mod update that changes a base value gets noticed.

## Errors

A file with an error is reported by file and line, in the log and in `/gearbalancer check`, and the last good rules stay in use. A rule that matches no item is a warning.

## Commands

Operator level 2. `/gearbalancer reload` reads the files again. `/gearbalancer limits` lists limit counts, `limits set <group> <count>` and `limits reset <group>` change them. `/gearbalancer check` writes `gear_balancer/rules-report.txt`: problems, drift, and rules another mod changed afterwards.
