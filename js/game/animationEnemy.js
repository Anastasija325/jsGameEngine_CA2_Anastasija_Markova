let enemyAni = [];
for(let i = 0; i < 2; i++){
    let img = new Image();
        img.src = "./resources/images/enemy/Alien_Idle/Alien_Idle"+(i+1)+".png";
        enemyAni.push(img);
}

export {enemyAni};