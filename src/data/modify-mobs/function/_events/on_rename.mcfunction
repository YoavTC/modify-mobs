advancement revoke @s only modify-mobs:_events/rename

execute positioned as @s rotated as @s anchored eyes positioned ^ ^ ^2 as @n[type=!player,distance=..5,predicate=modify-mobs:has_custom_name] run function modify-mobs:process