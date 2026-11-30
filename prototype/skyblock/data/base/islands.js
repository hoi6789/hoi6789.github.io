import * as mining from "./skills/mining.js"

export default {
    hub: {
        name: "The Hub",
        image: "test",
        subAreas: {
            coalMines: {
                name: "Coal Mines",
                nodes: {
                    stone: new mining.MiningNode("Stone", "", 5, 999999, 1, 1,{
                        stone: {
                            count: 1,
                        }
                    }),
                    coal: new mining.MiningNode("Coal", "", 8, 4, 4, 3, {
                        coal: {
                            count: 1,
                        }
                    }),
                    iron: new mining.MiningNode("Iron", "", 15, 4, 5, 5, {
                        iron: {
                            count: 1,
                            specialFortune: ["furnaceFortune"]
                        }
                    }),
                    iron2: new mining.MiningNode("Iron", "", 15, 4, 5, 5, {
                        iron: {
                            count: 1,
                            specialFortune: ["furnaceFortune"]
                        }
                    }),
                    iron3: new mining.MiningNode("Iron", "", 15, 4, 5, 5, {
                        iron: {
                            count: 1,
                            specialFortune: ["furnaceFortune"]
                        }
                    }),
                    iron4: new mining.MiningNode("Iron", "", 15, 4, 5, 5, {
                        iron: {
                            count: 1,
                            specialFortune: ["furnaceFortune"]
                        }
                    }),
                    iron5: new mining.MiningNode("Iron", "", 15, 4, 5, 5, {
                        iron: {
                            count: 1,
                            specialFortune: ["furnaceFortune"]
                        }
                    }),
                    iron6: new mining.MiningNode("Iron", "", 15, 4, 5, 5, {
                        iron: {
                            count: 1,
                            specialFortune: ["furnaceFortune"]
                        }
                    }),
                    iron7: new mining.MiningNode("Iron", "", 15, 4, 5, 5, {
                        iron: {
                            count: 1,
                            specialFortune: ["furnaceFortune"]
                        }
                    }),
                    iron8: new mining.MiningNode("Iron", "", 15, 4, 5, 5, {
                        iron: {
                            count: 1,
                            specialFortune: ["furnaceFortune"]
                        }
                    }),
                    iron9: new mining.MiningNode("Iron", "", 15, 4, 5, 5, {
                        iron: {
                            count: 1,
                            specialFortune: ["furnaceFortune"]
                        }
                    }),
                }
            },
            barn: {
                name: "Barn",
                nodes: {
                    stone: new mining.MiningNode("Stone", "", 5, -1, -1, 1,{
                        stone: {
                            count: 1,
                        }
                    }),
                }
            }
        }  
        
    },
    mine: {
        name: "Deep Caverns",
        image: "test",
        subAreas: {
            goldMine: {
                name: "Gold Mines",
                nodes: {
                    stone: new mining.MiningNode(),
                    iron: new mining.MiningNode(),
                    gold: new mining.MiningNode(),
                }
            },
            copperMine: {
                name: "Abandoned Camp",
                nodes: {
                    stone: new mining.MiningNode(),
                    copper: new mining.MiningNode(),
                    lapis: new mining.MiningNode(),
                }
            },
            redstoneMine: {
                name: "I dunno",
                nodes: {
                    stone: new mining.MiningNode(),
                    quicksilver: new mining.MiningNode(),
                    platinum: new mining.MiningNode()
                }
            },
            obsidianMine: {
                name: "Obsidian Sanctuary",
                nodes: {
                    stone: new mining.MiningNode(),
                    platinum: new mining.MiningNode(),
                    obsidian: new mining.MiningNode(),
                }
            }
        }
    }
}