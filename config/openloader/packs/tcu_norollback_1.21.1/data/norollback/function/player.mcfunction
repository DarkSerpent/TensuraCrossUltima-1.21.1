# TCU: No Rollback 2.2.0 sets disablePlayerMovementCheck here. That game rule was added
# in Minecraft 1.21.2 and does not exist in 1.21.1, so the function failed to load.
# Minecraft 1.21.1 has no game rule for the player movement check; turning it off
# needs code. This empty function replaces the jar's copy so the pack loads cleanly.
