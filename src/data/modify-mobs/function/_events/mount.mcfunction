advancement revoke @s only modify-mobs:_events/mount

execute as @n[type=interaction,tag=modify-mobs.saddle,nbt={interaction:{}}] unless predicate {condition:"minecraft:entity_properties",entity:"this",predicate:{"minecraft:vehicle":{}}} run return run kill @s
execute as @n[type=interaction,tag=modify-mobs.saddle,nbt={interaction:{}}] on vehicle run tag @s add modify-mobs.saddle_temp
ride @s mount @n[tag=modify-mobs.saddle_temp]
tag @n[tag=modify-mobs.saddle_temp] remove modify-mobs.saddle_temp