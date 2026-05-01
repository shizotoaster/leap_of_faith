import { EntityDamageCause, world } from "@minecraft/server";

world.beforeEvents.entityHurt.subscribe((event) => {
  event.cancel =
    event.damageSource.cause == EntityDamageCause.fall &&
    event.hurtEntity.getBlockStandingOn()?.typeId == "minecraft:hay_block";
});
