import {ITEMTYPE, ResourceNode, Item, std} from "../../../util.js"
/**
 * @import {ItemData} from "../../../util.js"
 */


class MiningNode extends ResourceNode {
    //constructor(name, hp, charges, rechargeTime, lootPool, xp) {
    //    super(name, hp, charges, rechargeTime, lootPool, xp);
    //}
    onTick() {
        console.log("ticking")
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
        type: ITEMTYPE.Tool,
        stackable: false
    }
}

export {stats, items, MiningNode};