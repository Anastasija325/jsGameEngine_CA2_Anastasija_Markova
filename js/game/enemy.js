import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"
import {Images} from "../engine/resources.js"
import Projectile from "./projectile.js"
import {enemyAni} from "./animationEnemy.js"
import Animator from "../engine/Animator.js"
import Animation from "../engine/Animation.js"
import Level from "./level.js"

class Enemy extends GameObject{
    constructor(x, y, w, h, colour, img, moveLimit){
        super(x,y);
        //this.addComponent(new Renderer(colour, w, h, img));
        this.addComponent(new Physics({x:40, y:0},{x:0, y:0}));

        this.animator = new Animator('blue', 90,128);
        this.addComponent(this.animator);
        let enemyAnimation = new Animation('blue', w, h, enemyAni, 2);
        this.animator.addAnimation("Idle", enemyAnimation);
        this.animator.setAnimation("Idle");
        this.renderer = this.animator;

        this.tag = "enemy";
        this.moveLimit = moveLimit;
        this.amountMoved = 0;
        this.movingRight = true;
        this.direction = 1;
        this.radius = 150;
        this.coolDownTime = 1;
        this.coolDownElapsed = 0;
        this.health = 5;
    }

    hit(){
        this.health --;
        this.healthBar.setCurrentHealth(this.health)
        if (this.health == 0){
            this.game.removeGameObject(this);
            this.game.removeGameObject(this.healthBar);
        }
    }

    update(deltaTime){

        const physics = this.getComponent(Physics);

        if(this.amountMoved < this.moveLimit){
            this.amountMoved += Math.abs(physics.velocity.x) * deltaTime;
        }
        else{
            physics.velocity.x *= -1;
            this.movingRight = false;
            this.direction *= -1;
            this.amountMoved = 0;
        }

        let platforms = this.game.gameObjects.filter((obj)=>obj.tag=="platform");
        for (let p of platforms){
            if(physics.isColliding(p.getComponent(Physics))){
                physics.velocity.y = 0;
                physics.acceleration.y = 0;
                this.y = p.y - this.getComponent(Renderer).height;
            }
        }

        let player = this.game.gameObjects.filter((obj)=>obj.tag=="player")[0];
        let xDiff = player.x - this.x;
        let yDiff = player.y - this.y;
        let distancetToPlayer = Math.sqrt(xDiff*xDiff + yDiff*yDiff);
        if(distancetToPlayer < this.radius){
            if(this.coolDownElapsed <= 0){
                this.fire(xDiff);
            }
            
        }
        this.coolDownElapsed -= deltaTime;
        super.update(deltaTime);

    }

    fire(xDiff){
        this.coolDownElapsed = this.coolDownTime;
        if (xDiff < 0 && this.direction == -1){
            this.game.addGameObject(new Projectile(this.x, this.y, {x:-150, y:0}, Images.enemyProjectile, this));
        }  
        else if (xDiff > 0 && this.direction == 1){
            this.game.addGameObject(new Projectile(this.x, this.y, {x:150, y:0}, Images.enemyProjectile, this)); 
        }  
    }
}

export default Enemy