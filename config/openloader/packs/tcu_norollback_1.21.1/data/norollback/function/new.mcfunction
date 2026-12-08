# TCU: No Rollback 2.2.0 is built for Minecraft 26.3, where this function sets the
# renamed game rules elytra_movement_check and player_movement_check. Minecraft 1.21.1
# can't parse those names, so the function failed to load. This pack sits above
# norollback-2.2.0+26.3.jar in OpenLoader and replaces it with the 1.21.1 rule.
gamerule disableElytraMovementCheck true
