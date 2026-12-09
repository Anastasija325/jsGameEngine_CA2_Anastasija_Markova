import GameObject from "../engine/gameobject.js"
import UI from "../engine/ui.js"

class WinUI extends GameObject{

    constructor(x,y){
        super(x,y);

        this.uiComponent = new UI("You Win!",x,y);
        this.addComponent(this.uiComponent);
    }

}

export default WinUI