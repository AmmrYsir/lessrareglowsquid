import { world } from "@minecraft/server";

// Glow squid spawn rules are handled via data-driven spawn_rules/glow_squid.json
// This script is kept as the behavior pack entry point
world.afterEvents.worldLoad.subscribe(() => {});
