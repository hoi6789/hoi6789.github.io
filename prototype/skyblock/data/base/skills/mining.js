import {ITEMTYPE, ResourceNode, Item, std} from "../../../util.js"
/**
 * @import {ItemData} from "../../../util.js"
 */


class MiningNode extends ResourceNode {
    //constructor(name, hp, charges, rechargeTime, lootPool, xp) {
    //    super(name, hp, charges, rechargeTime, lootPool, xp);
    //}
    elements = [
        {
            type: "label",
            id: "timerLabel",
            value(parent) {
                if(parent.charges == 0) {
                    return `${parent.recharge * window.Game.Speed / 1000}s / ${parent.rechargeTime * window.Game.Speed / 1000}s`;
                }
                return `${parent.HP * window.Game.Speed / 1000}s / ${parent.maxHP * window.Game.Speed / 1000}s`;
            }
        },
        {
            type: "progress",
            id: "progressBar",
            color(parent) {
                if(parent.charges == 0) {
                    return "red";
                }
                return "yellow";
            },
            value(parent) {
                if(parent.charges == 0) {
                    return 1 - parent.recharge / parent.rechargeTime;
                }
                return parent.HP / parent.maxHP;
            }
        },
        {
            type: "label",
            id: "chargesLabel",
            value(parent) {
                if(parent.charges >= 0) {
                    return `${parent.charges} / ${parent.maxCharges} remaining`;
                }
                return ""
            }
        }
    ]

    onTick() {
        //console.log("ticking")
        if(this.charges == 0) {
            this.recharge -= 1;
            if(this.recharge <= 0) {
                this.onReplenish();
            }
        } else {
            this.HP -= 1 + (std.getStat("miningSpeed") / 100);
            if(this.HP <= 0) {
                this.onLoot();
            }
        }
    }
    onLoot() {
        for(var key of Object.keys(this.lootPool)) {
            std.gainItem(key, this.lootPool[key].count);
        }
        std.gainXP("mining", this.xp)
        this.HP = this.maxHP;
        this.charges -= 1;
        if(this.charges == 0) {
            this.onDeplete();
        }
    }
    onDeplete() {

    }
    onReplenish() {
        this.charges = this.maxCharges;
        this.recharge = this.rechargeTime;
    }
}

var stats = {
    miningSpeed: {
        name: "Mining Speed",
        base: 0
    },
    miningFortune: {
        name: "Mining Fortune",
        base: 0
    },
    furnaceFortune: {
        name: "Furnace Fortune",
        base: 0,
        hidden: true
    }
}

/**
 * List of items added
 * @enum {ItemData}
 */
var items = {
    stone: {
        name: "Stone",
    },
    coal: {
        name: "Coal"
    },
    pickaxe: {
        name: "Pickaxe",
        tags: ["equippable", "unstackable", "tool"],
        slot: "Tool",
        stats: {
            miningSpeed: 100
        }
    },
    helmet: {
        name: "Mining Helmet",
        tags: ["equippable", "unstackable", "helmet"],
        slot: "Helmet",
        stats: {
            miningFortune: 100
        }
    },
    helmet2: {
        name: "Nothing Helmet",
        tags: ["equippable", "unstackable", "helmet"],
        slot: "Helmet",
        stats: {
            miningFortune: 1
        }
    }
}

export {stats, items, MiningNode};