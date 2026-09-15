team add modify-mobs.passive
team join modify-mobs.passive @a

# Clear empty mount entities
execute as @e[type=interaction,tag=modify-mobs.saddle] unless predicate {entity:"this",predicate:{"minecraft:passenger":{}},type:"minecraft:entity_properties"} run kill @s