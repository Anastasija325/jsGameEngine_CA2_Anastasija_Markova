let playerRun = [];
for(let i = 0; i < 6; i++){
    let img = new Image();
    img.src = "./resources/images/player/Jolene_Run/Run_Jolene"+(i+1)+".png";
    playerRun.push(img);
}

let playerIdle = [];
for(let i = 0; i < 4; i++){
    let img = new Image();
    img.src = "./resources/images/player/Jolene_Idle/Idle_Jolene"+(i+1)+".png";
    playerIdle.push(img);
}

let MplayerRun = [];
for(let i = 0; i < 6; i++){
    let img = new Image();
    img.src = "./resources/images/player/Mecha_Run/Jolene Mecha Run"+(i+1)+".png";
    MplayerRun.push(img);
}

let MplayerIdle = [];
for(let i = 0; i < 3; i++){
    let img = new Image();
    img.src = "./resources/images/player/Mecha_Idle/Jolene Mecha"+(i+1)+".png";
    MplayerIdle.push(img);
}

export {playerRun, playerIdle, MplayerIdle, MplayerRun};