# Modify Mobs

## Installing

Download the latest release from the [releases tab](https://github.com/YoavTC/modify-mobs/releases), open your Minecraft world directory and place the downloaded pack inside the datapack directory.
If the world is loaded, execute `/reload` or quit and rejoin.

## Using

Rename a Name Tag in an Anvil with one of these fields (i.e: `Silent:true`) to modify any mob:

### Numeric value

- `Scale:0.5` to `Scale:20` — adjusts mob size

### Boolean flags

- `Silent true/false` — mutes mob sounds
- `NoAI true/false` — disables AI behavior
- `Invisible true/false` — makes mob invisible
- `Visible true/false` — forces visibility
- `NoGravity true/false` — removes gravity
- `Gravity true/false` — enables gravity

True/false accepts: `true`, `True`, `1b`, `1`, `yes`, `Yes` (or the false equivalents: `false`, `False`, `0b`, `0`, `no`, `No`)

Apply the renamed tag to any mob (that can be renamed) by right-clicking
