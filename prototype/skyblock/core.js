import * as mining from "./data/base/skills/mining.js"
import * as islands from "./data/base/islands.js"
import * as recipes from "./data/base/recipes.js"
import * as collections from "./data/base/collections.js"
import * as util from "./util.js"
var skills = [mining]

window.Game = {
    Speed: 200,
    Data: {
        items: {},
        stats: {},
    },
    Stats: {},
    Islands: {},
    Inventory: {},
    Equipment: {
        Tool: [],
        Helmet: [],
        Chestplate: [],
        Leggings: [],
        Boots: [],
    },
    Offhand: [
        
    ],
    SkillXP: {},
    SkillLevels: {},
    XPCurve: [],

    Listeners: {},
    CurrentAction: undefined,
    DisplayState: undefined,
    LastItem: [undefined],
    
    doGameTick() {
       // console.log(typeof Game.CurrentAction)
        if(typeof Game.CurrentAction != "undefined") {
            Game.Islands[Game.CurrentAction[0]].subAreas[Game.CurrentAction[1]].nodes[Game.CurrentAction[2]].onTick();
            if(Game.DisplayState == "island") {
                Game.updateDOM(Game.CurrentAction[0], Game.CurrentAction[1], Game.CurrentAction[2]);
            }
           
        }
       // console.log("tick");
    },

    displayIsland(island) {
        var body = document.getElementById("islandUI");
        var newIslandDisplay = document.createElement("div");
        newIslandDisplay.id = "island" + island;
        newIslandDisplay.classList.add("islandDiv");
        newIslandDisplay.innerHTML = `
        <span>${Game.Islands[island].name}</span>
        `
        for(let subKey of Object.keys(Game.Islands[island].subAreas)) {
            var newSubDisplay = document.createElement("div");
            newSubDisplay.id = island + subKey;
            newSubDisplay.classList.add("subAreaDiv");
            newSubDisplay.innerHTML = `
            <span>${Game.Islands[island].subAreas[subKey].name}</span>
            `;
            newIslandDisplay.appendChild(newSubDisplay);

            var newSubGrid = document.createElement("div");
            newSubGrid.classList.add("subAreaGrid");
            newSubDisplay.appendChild(newSubGrid);

            for(let subNode of Object.keys(Game.Islands[island].subAreas[subKey].nodes)) {
                var node = Game.Islands[island].subAreas[subKey].nodes[subNode];
                var identifier = island + subKey + subNode;

                var newNodeDisplay = document.createElement("div");
                newNodeDisplay.id = identifier;
                newNodeDisplay.classList.add("nodeContainer");
                newNodeDisplay.addEventListener("click", function(e) {
                    window.Game.setAction(island, subKey, subNode);
                });

                var nodeNameDisplay = document.createElement("div");
                nodeNameDisplay.innerText = node.name;
                newNodeDisplay.appendChild(nodeNameDisplay);

                var nodeImg = document.createElement("img");
                nodeImg.src = node.image;
                nodeImg.addEventListener("error", function(e) {
                    this.src = './data/base/assets/placeholder.png';
                });
                newNodeDisplay.appendChild(nodeImg);


                for(var element of node.elements) {
                    var output;
                    switch(element.type) {
                        
                        case "label": {
                            output = document.createElement("div");
                            output.id = element.id + identifier;
                            output.textContent = element.value(node);
                        } break;
                        case "progress": {
                            output = document.createElement("div");
                            output.classList.add("progressBar");
                            output.id = element.id + identifier;
                            var innerBar = document.createElement("div");
                            innerBar.classList.add("progressBarInner");
                            innerBar.style.backgroundColor = element.color(node);
                            innerBar.style.width = `${element.value(node) * 100}%`;
                            output.appendChild(innerBar);
                        } break;
                        default: {

                        }
                    }
                    newNodeDisplay.appendChild(output);
                }
                newSubGrid.appendChild(newNodeDisplay);
            }
        }
        body.innerHTML = "";
        body.appendChild(newIslandDisplay);
        Game.DisplayState = "island";
    },

    loadIslands() {
        var leftPanel = document.getElementById("leftPanel");
        for(var key of Object.keys(Game.Islands)) {
            var newIslandButton = document.createElement("span");
            newIslandButton.setAttribute("onclick", `Game.displayIsland('${key}')`);
            newIslandButton.classList.add("islandButtonContainer")

            var islandImg = document.createElement("img");
            islandImg.src = Game.Islands[key].image;
            islandImg.addEventListener("error", function(e) {
                this.src = './data/base/assets/placeholder.png';
            })

            var tooltipSpan = document.createElement("span");
            tooltipSpan.classList.add("islandButtonTooltip")
            tooltipSpan.innerHTML = Game.Islands[key].name;

            newIslandButton.appendChild(islandImg);
            newIslandButton.appendChild(tooltipSpan);
            leftPanel.appendChild(newIslandButton);
        }
        
    },

    loadInventory() {
        var body = document.getElementById("islandUI");
        body.innerHTML = "";

        // create the equipment ui. one row for equipment, one row for held items
        var equipmentDisplay = document.createElement("div");
        equipmentDisplay.classList.add("inventoryGrid");
        for(let key of Object.keys(Game.Equipment)) {
            var equipment = document.createElement("div");
            equipment.classList.add("itemContainer");
            equipment.id = key + "storage";

            var itemName = document.createElement("p");
            itemName.textContent = key;
            itemName.id = key + "storageName";
            
            equipment.appendChild(itemName);

            var itemImage = document.createElement("img");
            itemImage.src = `./data/base/assets/ui/no${key}.png`;
            itemImage.id = key + "storageImage";
            
            itemImage.addEventListener("error", function(e) {
                this.src = './data/base/assets/placeholder.png';
            });
            equipment.appendChild(itemImage);
            equipmentDisplay.appendChild(equipment)
        }
        body.appendChild(equipmentDisplay);

        // create the inventory grid
        var inventoryDisplay = document.createElement("div");
        inventoryDisplay.classList.add("inventoryGrid");
        for(let key of Object.keys(Game.Inventory)) {
            for(var i = 0; i < Game.Inventory[key].metaData.length; i++) {
                var displayTarget = inventoryDisplay;
                var equip = false;
                if("equipped" in JSON.parse(Game.Inventory[key].metaData[i])) {
                    equip = true;
                    displayTarget = document.getElementById(`${Game.Inventory[key].itemData.slot}storage`);
                }

                var item = document.createElement("div");
                item.classList.add("itemContainer");
                item.dataset.metaIndex = i;
                
                var itemName = document.createElement("p");
                itemName.textContent = Game.Inventory[key].itemData.name;
                item.appendChild(itemName);

                var itemImage = document.createElement("img");
                itemImage.src = Game.Inventory[key].itemData.texture;
                itemImage.addEventListener("error", function(e) {
                    this.src = './data/base/assets/placeholder.png';
                })
                item.appendChild(itemImage);

                var itemCount = document.createElement("p");
                itemCount.textContent = Game.Inventory[key].metaCount[i];
                item.appendChild(itemCount);

                inventoryDisplay.appendChild(item);
                if(equip) {
                    displayTarget.innerHTML = "";
                    displayTarget.appendChild(item);
                }

                item.addEventListener("click", function(e) {
                    window.Game.displayItem(key, this.dataset.metaIndex);
                })
            }
        }
        body.appendChild(inventoryDisplay);

        Game.DisplayState = "inventory";
    },

    updateDOM(island, subArea, node) {
        var target = Game.Islands[island].subAreas[subArea].nodes[node];
        var identifier = island + subArea + node;
        for(var element of target.elements) {
            switch(element.type) {
                case "label": {
                    document.getElementById(element.id + identifier).innerText = element.value(target);
                } break;
                case "progress": {
                    document.getElementById(element.id + identifier).children[0].style.width = `${element.value(target) * 100}%`;
                    document.getElementById(element.id + identifier).children[0].style.backgroundColor = element.color(target);
                } break;
                default: {

                }
            }
        }
    },

    setAction(island, subArea, node) {
        this.CurrentAction = [island, subArea, node];
    },

    displayItem(itemKey, metaIndex) {
        //console.log(itemKey);
        Game.LastItem = [itemKey, metaIndex];
        var item = Game.Inventory[itemKey];
        var selectPanel = document.getElementById("rightModal");
        selectPanel.innerHTML = "";
        selectPanel.style.height = "50%";
        // render item icon
        var itemImage = document.createElement("img");
        itemImage.src = item.itemData.texture;
        itemImage.addEventListener("error", function(e) {
            this.src = './data/base/assets/placeholder.png';
        })
        selectPanel.append(itemImage);
        // render item name
        var itemName = document.createElement("p");
        itemName.innerText = `${item.itemData.name} x${item.metaCount[metaIndex]}`;
        selectPanel.append(itemName);
        // render important item tags
        var tagList = document.createElement("p");
        var renderText = "";
        for(let tag of item.itemData.tags) {
            switch(tag) {
                case "helmet": {
                    renderText += "Helmet";
                } break;
                case "chestplate": {
                    renderText += "Chestplate";
                } break;
                case "leggings": {
                    renderText += "Leggings";
                } break;
                case "boots": {
                    renderText += "Boots";
                } break;
                case "tool": {
                    renderText += "Tool";
                } break;
            }
            renderText += ", "
            renderText = renderText.slice(0, -2);
        }
        tagList.innerText = renderText;
        selectPanel.append(tagList);
        // render item stats
        var statList = document.createElement("div");
        var statBlock = item.getStats(metaIndex)
        for(let statKey of Object.keys(statBlock)) {
            var stat = document.createElement("p");
            stat.innerText = `${Game.Data.stats[statKey].name}: ${statBlock[statKey]}`
            statList.appendChild(stat);
        }
        selectPanel.append(statList);
        // sell button (temporary implementation until i add money)
        var buttonSell = document.createElement("button");
        buttonSell.innerText = "i'll figure this out man";
        // equip button (important!!!)
        if(item.itemData.tags.includes("equippable")) {
            var buttonEquip = document.createElement("button");
            let isEquipped = false;
            buttonEquip.innerText = "Equip";
            if("equipped" in JSON.parse(item.metaData[metaIndex])) {
                isEquipped = true;
                buttonEquip.innerText = "Unequip";
            }
            buttonEquip.addEventListener("click", function(e) {
                var newMeta;
                if(window.Game.Equipment[item.itemData.slot].length > 0) {
                    // unequip item
                    var itemRef = window.Game.Equipment[item.itemData.slot];
                    console.log(itemRef[2]);
                    delete itemRef[2].equipped;
                    console.log(itemRef[2]);
                    newMeta = util.std.modifyItem(itemRef[0], itemRef[1], JSON.stringify(itemRef[2]), 1);
                    window.Game.Equipment[item.itemData.slot] = [];
                }
                if(!isEquipped) {
                    // equip item
                    var meta = JSON.parse(item.metaData[metaIndex]);
                    meta.equipped = true;
                    newMeta = util.std.modifyItem(itemKey, metaIndex, JSON.stringify(meta), 1);
                    window.Game.Equipment[item.itemData.slot] = [itemKey, newMeta, meta];
                }
                window.Game.updateStats();
                window.Game.loadInventory();
                window.Game.displayItem(itemKey, newMeta);
            });
            var buttonAscend = document.createElement("button");
            buttonAscend.innerHTML = "ASCEND"
            buttonAscend.addEventListener("click", function(e) {
                var meta = JSON.parse(item.metaData[metaIndex]);
                console.log(`idk ${metaIndex}`)
                meta.ascended = true;
                var newMeta = util.std.modifyItem(itemKey, metaIndex, JSON.stringify(meta), 1);
                window.Game.loadInventory();
                window.Game.displayItem(itemKey, newMeta);
            });
            selectPanel.append(buttonEquip);
            selectPanel.append(buttonAscend);
        }
        // render lore
    },

    updateStats() {
        Game.Stats = {}; 
        for(let stat of Object.keys(Game.Data.stats)) {
            Game.Stats[stat] = Game.Data.stats[stat].base;
        }
        for(let equipmentKey of Object.keys(Game.Equipment)) {
            if(Game.Equipment[equipmentKey].length != 0) {
                // do the thing that checks for stats
                var itemRef = Game.Equipment[equipmentKey];
                // itemRef[0] is a string representing the itemID
                // itemRef[1] is the metaIndex
                // itemRef[2] is a cached copy of the metaData for error correction bullshit
                var statCache = Game.Inventory[itemRef[0]].getStats(itemRef[1], "live")
                for(let stat of Object.keys(statCache)) {
                    if(typeof Game.Stats[stat] != "undefined") {
                        Game.Stats[stat] += statCache[stat];
                    }
                }
            }
        }
        console.log(Game.Stats);
    }
}

for(var i = 0; i < skills.length; i++) {
    // Load items
    console.log(skills[i])
    Object.assign(Game.Data.items, skills[i].items);
    // Load stats
    Object.assign(Game.Data.stats, skills[i].stats);
    Game.updateStats();
    // Load ?? 
}

Object.assign(Game.Islands, islands.default)

function generateCurve() {
    var maxLevel = 30;
    var xpBase = 50;
    var xpMult = 0.5;
    var xpExpRoot = 1.2;
    var xpExpPower = 0.6;
    var retArray = [];
    var tally = 0;

    for(let i = 0; i < maxLevel; i++) {
        tally += xpBase + (xpBase * xpMult * i * Math.pow(xpExpRoot, xpExpPower * i));
        if(tally < 100) {
            retArray.push(Number(tally.toPrecision(1)));
        } else {
            retArray.push(Number(tally.toPrecision(2)));
        }
    }

    return retArray;
}

Game.XPCurve = generateCurve();

Game.loadIslands();
Game.displayIsland("hub");
util.std.gainItem("helmet", 2);
util.std.gainItem("helmet2", 1);
setInterval(Game.doGameTick, Game.Speed);



window.Util = util;
console.log(Game.Data);
console.log(Game.XPCurve);