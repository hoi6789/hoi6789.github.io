/**
 * Information stored by items.
 * @typedef {Object} ItemData
 * @property {string} name - human-readable name
 * @property {string} texture - url to texture, defaults to placeholder
 * @property {boolean} stackable - whether or not each item should be treated as a unique specimen, defaults to no
 * @property {number} rarity - item rarity, defaults to 0 (common)
 */

/**
 * @typedef {Object} LootPool
 * @property {number} count - how much of that item should be awarded
 * @property {number} chance - odds that this item should be awarded, defaults to 1
 * @property {Array} specialFortune - list of "extra fortune types" that should be used in addition to default fortune when rolling
 * @property {number} rarity - what rarity type to use for announcements, defaults to 0
 */

/**
 * @enum {number}
 */
export const ITEMTYPE = {
    Generic: 0,
    Tool: 1,
    Helmet: 2,
    Chestplate: 3,
    Leggings: 4,
    Boots: 5,
    Necklace: 6,
    Gloves: 7,
    Belt: 8,
    Cloak: 9,
    Accessory: 10,
}

export const std = {
    getStat(statName) {
        if(typeof window.Game.Stats[statName] != "undefined") {
            return window.Game.Stats[statName];
        } else return 0;
    },
    gainItem(item, count) {
        var itemData = window.Game.Data.items[item];
        var flooredCount = Math.floor(count);
        var decimal = count - flooredCount;
        console.log(itemData);
        if(typeof window.Game.Inventory[item] == "undefined") {
            window.Game.Inventory[item] = new Item(itemData);
        }
        if(Math.random() <= decimal) {
            flooredCount += 1;
        }
        window.Game.Inventory[item].count += flooredCount;
        var modIndex = window.Game.Inventory[item].metaData.indexOf("{}");
        if(modIndex == -1) {
            window.Game.Inventory[item].metaData.push("{}");
            window.Game.Inventory[item].metaCount.push(0);
            modIndex = window.Game.Inventory[item].metaCount.length - 1;
        }
        window.Game.Inventory[item].metaCount[modIndex] += flooredCount;
        
        if(window.Game.DisplayState == "inventory") {
            window.Game.loadInventory();
        }
        if(item == window.Game.LastItem[0]) {
            window.Game.displayItem(window.Game.LastItem[0], window.Game.LastItem[1]);
        }
        std.print(`Gained ${flooredCount} ${itemData.name}`)
    },
    modifyItem(item, modIndex, newData, count = 1) {
        var toModify = window.Game.Inventory[item];
        var oldIndex = modIndex
        var newIndex = toModify.metaData.indexOf(newData);
        var indexChanged = false;
        console.log(newIndex);
        if(oldIndex == -1) {
            std.print("what the fuck");
            return;
        }
        if(toModify.metaCount[oldIndex] < count) {
            std.print("Error: not enough items to modify, somehow")
            return
        }
        if(newIndex == -1) {
            toModify.metaData.push(newData);
            toModify.metaCount.push(count);
            newIndex = toModify.metaData.length - 1;
        } else {
            toModify.metaCount[newIndex] += count;
        }
        toModify.metaCount[oldIndex] -= count;
        if(toModify.metaCount[oldIndex] == 0) {
            toModify.metaData.splice(oldIndex, 1);
            toModify.metaCount.splice(oldIndex, 1);
            indexChanged = true;
        }
        if(indexChanged) {
            if(newIndex > oldIndex) newIndex -= 1;
            console.log("stage 0");
            console.log(window.Game.Data.items[item].tags);
            if(window.Game.Data.items[item].tags.includes("equippable")) {
                // check if the item is equippable
                // then check if the item is currently equipped
                // then check if the item's equip slot has decreased (compare removed oldIndex w/ item index)
                // then remove item
                console.log("stage 1");
                if(window.Game.Equipment[window.Game.Data.items[item].slot][0] == item) {
                    console.log("stage 2");
                    if(window.Game.Equipment[window.Game.Data.items[item].slot][1] >= oldIndex) {
                        console.log("stage 3");
                        window.Game.Equipment[window.Game.Data.items[item].slot][1] -= 1;
                    }
                }
            }
        }
        console.log(newData)
        console.log(JSON.parse(newData));
        if("equipped" in JSON.parse(newData)) {
            window.Game.Equipment[window.Game.Data.items[item].slot][1] = newIndex;
            window.Game.Equipment[window.Game.Data.items[item].slot][2] = JSON.parse(newData);
            window.Game.updateStats();
        }
        console.log(newIndex);
        return newIndex;
    },
    gainXP(skill, count) {
        if(typeof window.Game.SkillXP[skill] == "undefined") {
            window.Game.SkillXP[skill] = 0;
        }
        if(typeof window.Game.SkillLevels[skill] == "undefined") {
            window.Game.SkillLevels[skill] = 0;
        }
        window.Game.SkillXP[skill] += count;
        if(window.Game.SkillXP[skill] > window.Game.XPCurve[window.Game.SkillLevels[skill]]) {
            window.Game.SkillLevels[skill]++;
            std.print(`LEVEL UP! ${skill} level from ${window.Game.SkillLevels[skill] - 1} to ${window.Game.SkillLevels[skill]}`);
        }
    },
    print(text) {
        var newLog = document.createElement("p");
        newLog.innerHTML = text;
        var rightPanel = document.getElementById("rightPanel")
        rightPanel.appendChild(newLog);
        rightPanel.scrollTop += newLog.clientHeight;
    }
}

export class ResourceNode {
    name;
    texture;

    elements;

    maxHP;
    HP;
    maxCharges;
    charges;
    rechargeTime;
    recharge;
    lootPool;
    xp;

    /**
     * 
     * @param {string} name 
     * @param {number} hp 
     * @param {number} charges 
     * @param {number} rechargeTime 
     * @param {LootPool} lootPool 
     * @param {number} xp 
     */
    constructor(name, image, hp, charges, rechargeTime, xp, lootPool) {
        this.name = name;
        this.image = image

        this.maxHP = hp;
        this.maxCharges = charges;
        this.rechargeTime = rechargeTime;
        
        this.lootPool = lootPool;
        this.xp = xp;

        this.HP = this.maxHP;
        this.charges = this.maxCharges;
        this.recharge = this.rechargeTime;
    }

    /**
     * Thing that happens every Game tick
     */
    onTick() {
        this.HP -= 1;
        if(this.HP <= 0) {
            this.onLoot();
        }
    }

    /**
     * Thing that happens when the node is fully broken
     */
    onLoot() {

    }

    onDeplete() {

    }

    onReplenish() {

    }

    updateData() {
        
    }
}

export class Item {
    /**
     * @type {ItemData}
     */
    itemData = {
        name: "N/A",
        texture: "./data/base/assets/placeholder.png",
        tags: [],
        stats: {},
    };
    count = 0;
    metaData = [];
    metaCount = [];

    /**
     * 
     * @param {ItemData} itemData 
     */
    constructor(itemData) {
        Object.assign(this.itemData, itemData);
    }

    getStats(metaIndex, context) {
        var statBlock = {};
        var addStat = function(stat, value) {
            if(!(stat in statBlock)) statBlock[stat] = 0;
            statBlock[stat] += value;
        }

        var meta = JSON.parse(this.metaData[metaIndex])
        if("ascended" in meta) addStat("miningSpeed", 100);

        if(typeof this.itemData.stats != undefined) {
            for(let statKey of Object.keys(this.itemData.stats)) {
                addStat(statKey, this.itemData.stats[statKey]);
            }
        }
        return statBlock;
    }

}

//ResourceNode.onTick()