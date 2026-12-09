import Game from "../engine/game.js"
import Button from "./Button.js"

class Menu extends Game{

    constructor(canvasId){
        super(canvasId);
        let start = new Button(this.canvas.width/2 - 50, this.canvas.height/2 - 50, 100, 40, '#8f2243', "Start");
        this.addGameObject(start);
        this.camera.target = start;
    }

}

export default Menu;    