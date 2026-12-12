import Game from "../engine/game.js"
import Confiner from "../engine/confiner.js"
import Player from "./player.js"
import Platform from "./platform.js"
import Collectible from "./collectible.js"
import {Images} from "../engine/resources.js"
import Enemy from "./enemy.js"
import healthBar from "./healthBar.js"
import PlayerUI from "./PlayerUI.js"
import Button from "./Button.js"
import Checkpoint from "./Checkpoint.js"
import PowerUp from "./PowerUp.js"
import WinUI from "./WinUI.js"
import { AudioFiles } from "../engine/resources.js"


class Level extends Game{
    constructor(canvas){
        AudioFiles.background.play();
        super(canvas);
        let canHeight = this.canvas.height;
        this.player = new Player(10, canHeight-200, Images.player, canHeight);
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, 0, 2000, this.canvas.height)
        

        let platforms = [
            new Platform(0, canHeight-30, 500, 30, 'green', Images.tile),
            new Platform(400, canHeight-300, 300, 30, 'green', Images.tile),
            new Platform(600, canHeight-30, 200, 30, 'green', Images.tile),
            new Platform(0, canHeight-150, 300, 30, 'green', Images.tile),
            new Platform(1000, canHeight-200, 100, 30, 'green', Images.tile),
            new Platform(1100, canHeight-600, 100, 30, 'green', Images.tile),
            new Platform(870, canHeight-125, 50, 30, 'green', Images.tile),
            new Platform(1300, canHeight-200, 200, 30, 'green', Images.tile),
            new Platform(1200, canHeight-30, 500, 30, 'green', Images.tile),
            new Platform(1900, canHeight-450, 500, 30, 'green', Images.tile),
        ];

        let collectibles = [
            new Collectible(100, canHeight-195, 30, 30, 'yellow', Images.collectible),
            new Collectible(700, canHeight-75, 30, 30, 'yellow', Images.collectible),
            new Collectible(80, canHeight-75, 30, 30, 'yellow', Images.collectible),
            new Collectible(1150, canHeight-640, 30, 30, 'yellow', Images.collectible),
            new Collectible(1250, canHeight-75, 30, 30, 'yellow', Images.collectible),
            new Collectible(1050, canHeight-250, 30, 30, 'yellow', Images.collectible),
            new Collectible(600, canHeight-350, 30, 30, 'yellow', Images.collectible),
        ];

        let enemies = [
            new Enemy(210, canHeight-200, 128, 128, 'red', Images.enemy, 50),
            new Enemy(650, canHeight-100, 128, 128, 'red', Images.enemy, 100),
            new Enemy(450, canHeight-300, 128, 128, 'red', Images.enemy, 140),
            new Enemy(1400, canHeight-100, 128, 128, 'red', Images.enemy, 100),
            new Enemy(1850, canHeight-500, 128, 128, 'red', Images.enemy, 25),
            new Enemy(320, canHeight-10, 128, 128, 'red', Images.enemy, 70),
            
        ]

        let checkpoints = [
            new Checkpoint(1400, canHeight-328, 22, 128, 'green', Images.checkpoint),
        ]

        let powerUps = [
            new PowerUp(1600, canHeight-100, 70, 70, 'blue', Images.powerUp),
        ]

        for(const p of platforms){
            this.addGameObject(p);
        }

        for(const c of collectibles){
            this.addGameObject(c);
        }

        for(const e of enemies){
            this.addGameObject(e);

            e.healthBar = new healthBar(37, 0, 50, 10, e, e.health, 'red');
            this.addGameObject(e.healthBar);
        }

        for(const ch of checkpoints){
            this.addGameObject(ch);
        }

        for(const pu of powerUps){
            this.addGameObject(pu);
        }


        let playerHealthBar = new healthBar(10, 10, 500, 40, this.camera, 100, '#bb6cff');
        this.addGameObject(playerHealthBar);
        this.player.setHealthBar(playerHealthBar);
        this.addGameObject(this.player);
        this.playerUI = new PlayerUI(this.canvas.width-100,10);
        this.addGameObject(this.playerUI);
        this.addGameObject(new Button(this.canvas.width/2 - 50, 10, 100, 40, '#8f2243', "Pause"));

    }

    update(deltaTime){
        if(this.player.score == 70){
            this.player.score == 100;  
            this.win = new WinUI(this.player.x-20, this.player.y-50);
            this.addGameObject(this.win);
            this.player.speed = 0; 
            this.player.jumpForce = 0;
        }
        super.update(deltaTime);
    }
}

export default Level