import * as mining from "./data/base/skills/mining.js"
import * as islands from "./data/base/islands.js"
import * as util from "./util.js"
var skills = [mining]

window.Game = {
    Speed: 200,
    Data: {
        items: {}
    },
    Stats: {},
    Islands: {},
    Inventory: {},
    SkillXP: {},
    CurrentAction: undefined,

    DisplayState: undefined,
    
    doGameTick() {
       // console.log(typeof Game.CurrentAction)
        if(typeof Game.CurrentAction != "undefined") {
            Game.Islands[Game.CurrentAction[0]].subAreas[Game.CurrentAction[1]].nodes[Game.CurrentAction[2]].onTick();
            Game.updateDOM(Game.CurrentAction[0], Game.CurrentAction[1], Game.CurrentAction[2]);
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
                })

                var nodeNameDisplay = document.createElement("div");
                nodeNameDisplay.innerText = node.name;
                newNodeDisplay.appendChild(nodeNameDisplay);

                var nodeImg = document.createElement("img");
                nodeImg.src = node.image;
                nodeImg.addEventListener("error", function(e) {
                    this.src = './data/base/assets/placeholder.png';
                    console.log("error lol");
                })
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

                /*
                var timerText = document.createElement("div");
                timerText.id = "timer" + island + subKey + subNode;
                timerText.innerHTML = `${node.HP * Game.Speed / 1000}s / ${node.maxHP * Game.Speed / 1000}s`;
                
                var progressBar = document.createElement("div");
                progressBar.id = "progress" + island + subKey + subNode;
                progressBar.classList.add("progressBar");
                progressBar.innerHTML = "<div class='progressBarInner'></div>";

                var subText = document.createElement("div");
                subText.id = "timer" + island + subKey + subNode;
                subText.innerHTML = "test";

                newNodeDisplay.innerHTML = `
                <div>${node.name}</div>
                `;

                newNodeDisplay.append(nodeImg, timerText, progressBar, subText);
                */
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
                console.log("error lol");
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
        var inventoryDisplay = document.createElement("div");
        inventoryDisplay.classList.add("inventoryGrid");
        for(let key of Object.keys(Game.Inventory)) {
            var item = document.createElement("div");
            item.classList.add("itemContainer");
            
            var itemName = document.createElement("p");
            itemName.textContent = Game.Inventory[key].itemData.name;
            item.appendChild(itemName);

            var itemImage = document.createElement("img");
            itemImage.src = Game.Inventory[key].itemData.texture;
            itemImage.addEventListener("error", function(e) {
                this.src = './data/base/assets/placeholder.png';
                console.log("error lol");
            })
            item.appendChild(itemImage);

            var itemCount = document.createElement("p");
            itemCount.textContent = Game.Inventory[key].count;
            item.appendChild(itemCount);

            inventoryDisplay.appendChild(item);
        }
        body.innerHTML = "";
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
}

for(var i = 0; i < skills.length; i++) {
    // Load items
    console.log(skills[i])
    //console.log(skill.items)
    Object.assign(Game.Data.items, skills[i].items)
    // Load stats
    // Load ?? 
}

Object.assign(Game.Islands, islands.default)


Game.loadIslands();
Game.displayIsland("hub");
setInterval(Game.doGameTick, Game.Speed);

window.Util = util;
console.log(Game.Data)