import * as mining from "./data/base/skills/mining.js"
import * as islands from "./data/base/islands.js"
import * as util from "./util.js"
var skills = [mining]

window.Game = {
    Data: {
        items: {}
    },
    Stats: {},
    Islands: {},
    Inventory: {},
    SkillXP: {},
    CurrentAction: undefined,
    
    doGameTick() {
       // console.log(typeof Game.CurrentAction)
        if(typeof Game.CurrentAction != "undefined") {
            Game.CurrentAction.onTick();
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
        for(var subKey of Object.keys(Game.Islands[island].subAreas)) {
            var newSubDisplay = document.createElement("div");
            newSubDisplay.id = island + subKey;
            newSubDisplay.classList.add("subAreaDiv");
            newSubDisplay.innerHTML = `
            <span>${Game.Islands[island].subAreas[subKey].name}</span>
            `;
            newIslandDisplay.appendChild(newSubDisplay);
            for(var subNode of Object.keys(Game.Islands[island].subAreas[subKey].nodes)) {
                var newNodeDisplay = document.createElement("div");
                newNodeDisplay.id = island + subKey + subNode;
                newNodeDisplay.classList.add("nodeDiv");
                newNodeDisplay.innerHTML = `
                <span>${Game.Islands[island].subAreas[subKey].nodes[subNode].name}</span>
                <button onclick="window.Game.setAction('${island}', '${subKey}', '${subNode}')">Begin</button>
                `;
                newSubDisplay.appendChild(newNodeDisplay);
            }
        }
        body.innerHTML = "";
        body.appendChild(newIslandDisplay);
    },

    loadIslands() {
        var leftPanel = document.getElementById("leftPanel");
        for(var key of Object.keys(Game.Islands)) {
            var newIslandButton = document.createElement("span");
            newIslandButton.setAttribute("onclick", `Game.displayIsland('${key}')`);
            newIslandButton.classList.add("islandButtonContainer")
            var islandImg = document.createElement("img");
            islandImg.src = Game.Islands[key].image;
            islandImg.setAttribute("onerror", "this.src = './data/base/assets/placeholder.png'");
            /*addEventListener("error", (event) => {
                islandImg.src = "./data/base/assets/placeholder.png";
                console.log("error lol " + islandImg)
            });*/
            newIslandButton.appendChild(islandImg);
            leftPanel.appendChild(newIslandButton);
        }
        
    },

    updateDOM() {

    },

    setAction(island, subArea, node) {
        this.CurrentAction = Game.Islands[island].subAreas[subArea].nodes[node]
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
setInterval(Game.doGameTick, 200);

window.Util = util;
console.log(Game.Data)