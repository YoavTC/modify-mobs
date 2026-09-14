team add modify-mobs.passive
team join modify-mobs.passive @a

# Clear empty mount entities
execute as @e[type=interaction,tag=modify-mobs.saddle] unless predicate {condition:"minecraft:entity_properties",entity:"this",predicate:{"minecraft:vehicle":{}}} run kill @s