import GameObject from "../engine/gameobject.js"
import UI from "../engine/ui.js"

class PlayerUI extends GameObject{

    constructor(x,y){
        super(x,y);

        this.uiComponent = new UI("Score: 0;",x,y);
        this.addComponent(this.uiComponent);
    }

    update(deltaTime){
        const player = this.game.gameObjects.filter((obj) => obj.tag == "player")[0];
        let str = "Score: "+ player.score;
        this.uiComponent.setText(str);
        super.update(deltaTime);
    }

}

export default PlayerUI