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

var body = document.getElementById("islandUI");
for(var key of Object.keys(Game.Islands)) {
    var newIslandDisplay = document.createElement("div");
    newIslandDisplay.id = "island" + key;
    newIslandDisplay.innerHTML = `
    <span>${Game.Islands[key].name}</span>
    `
    for(var subKey of Object.keys(Game.Islands[key].subAreas)) {
        var newSubDisplay = document.createElement("div");
        newSubDisplay.id = key + subKey;
        newSubDisplay.innerHTML = `
        <span>${Game.Islands[key].subAreas[subKey].name}</span>
        `;
        newIslandDisplay.appendChild(newSubDisplay);
        for(var subNode of Object.keys(Game.Islands[key].subAreas[subKey].nodes)) {
            var newNodeDisplay = document.createElement("div");
            newNodeDisplay.id = key + subKey + subNode;
            newNodeDisplay.innerHTML = `
            <span>${Game.Islands[key].subAreas[subKey].nodes[subNode].name}</span>
            <button onclick="window.Game.setAction('${key}', '${subKey}', '${subNode}')">Begin</button>
            `;
            newIslandDisplay.appendChild(newNodeDisplay);
        }
    }
    
    body.appendChild(newIslandDisplay);
    body.appendChild(document.createElement("hr"));
}

setInterval(Game.doGameTick, 200);

window.Util = util;
console.log(Game.Data)