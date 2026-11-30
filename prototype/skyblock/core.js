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
                var newNodeDisplay = document.createElement("div");
                newNodeDisplay.id = island + subKey + subNode;
                newNodeDisplay.classList.add("nodeContainer");
                newNodeDisplay.addEventListener("click", function(e) {
                    window.Game.setAction(island, subKey, subNode);
                })

                var nodeImg = document.createElement("img");
                nodeImg.src = node.image;
                nodeImg.addEventListener("error", function(e) {
                    this.src = './data/base/assets/placeholder.png';
                    console.log("error lol");
                })

                var timerText = document.createElement("div");
                timerText.id = "timer" + island + subKey + subNode;
                timerText.innerHTML = `${node.HP * Game.Speed / 1000}s / ${node.maxHP * Game.Speed / 1000}s`;
                
                var progressBar = document.createElement("div");
                progressBar.id = "progress" + island + subKey + subNode;
                progressBar.innerHTML = "css fake progress bar"

                var subText = document.createElement("div");
                subText.id = "timer" + island + subKey + subNode;
                subText.innerHTML = "test";

                newNodeDisplay.innerHTML = `
                <div>${node.name}</div>
                `;

                newNodeDisplay.append(nodeImg, timerText, progressBar, subText);

                newSubGrid.appendChild(newNodeDisplay);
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

    updateDOM(island, subArea, node) {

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
setInterval(Game.doGameTick, Game.Speed);

window.Util = util;
console.log(Game.Data)