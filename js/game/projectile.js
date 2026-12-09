import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"

class Projectile extends GameObject{
    constructor(x, y, velocity, img, src){
        super(x, y);
        this.addComponent(new Physics(velocity, {x:0, y:0}, {x:0, y:0}));
        this.addComponent(new Renderer('green', 20, 10, img));
        this.source = src;
    }

    update(deltaTime){
        let objs = this.game.gameObjects.filter(obj => obj.tag == "platform" || obj.tag == "player" || obj.tag == "enemy");
        for(let obj of objs){
            if (this.getComponent(Physics).isColliding(obj.getComponent(Physics))){
                if(obj.tag == "player" && this.source.tag != "player"){
                    this.game.removeGameObject(this);
                    console.log("1");
                    obj.hit();
                    
                }
                else if (this.source.tag == "player" && obj.tag == "enemy"){
                    this.game.removeGameObject(this);
                    obj.hit();
                    console.log("2");
                }
                else if(this.source != obj){
                    this.game.removeGameObject(this);
                    console.log("3");
                }
                console.log("4");
            }
            
        }

        super.update(deltaTime);
    }
}

export default Projectile