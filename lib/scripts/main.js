import { EntityDamageCause, world } from "@minecraft/server";
world.beforeEvents.entityHurt.subscribe((event) => {
    var _a;
    event.cancel =
        event.damageSource.cause == EntityDamageCause.fall &&
            ((_a = event.hurtEntity.getBlockStandingOn()) === null || _a === void 0 ? void 0 : _a.typeId) == "minecraft:hay_block";
});
//# sourceMappingURL=main.js.map