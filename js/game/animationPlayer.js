let playerRun = [];
for(let i = 0; i < 6; i++){
    let img = new Image();
    //img.src = "./resources/images/player/run/AgentBlack"+(i+1)+".png";
    img.src = "./resources/images/player/Jolene_Run/Run_Jolene"+(i+1)+".png";
    playerRun.push(img);
}

let playerIdle = [];
for(let i = 0; i < 4; i++){
    let img = new Image();
    img.src = "./resources/images/player/Jolene_Idle/Idle_Jolene"+(i+1)+".png";
    playerIdle.push(img);
}

export {playerRun, playerIdle};