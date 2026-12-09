import GameObject from "../engine/gameobject.js"
import Level from "./level.js";
import Renderer from "../engine/renderer.js"

class Button extends GameObject{

    constructor(x,y,w,h,col,text){
        super(x,y);
        
        this.addComponent(new Renderer(w,h));
        this.width = w;
        this.height = h;
        this.color = col;
        this.text = text;
        this.boundClick = this.click.bind(this)
        document.addEventListener('click', this.boundClick, false);
    }

    draw(ctx){
        let cam = this.game.camera;
        ctx.fillStyle = this.color;
        ctx.fillRect(cam.x+this.x, cam.y+this.y, this.width, this.height);
        ctx.font = "20px Ariel";
        ctx.textAllign = "center";
        ctx.fillStyle = "white";
        ctx.textBaseLine = "bottom";
        ctx.fillText(this.text, cam.x+this.x+this.width/3.5, cam.y+this.y+20); 
    }

    click(event){
        let rect = this.game.canvas.getBoundingClientRect();
        let width = this.widgth;
        let height = this.height;
        let mouseX = event.clientX - rect.left;
        let mouseY = event.clientY - rect.top;
        if(mouseX > this.x && mouseX < this.x + this.width && mouseY > this.y && mouseY < this.y +this.height){
            if(this.text == "Start"){
                document.removeEventListener('click', this.boundClick, false);
                let level = new Level(this.game.canvas.id);
                level.start();
            }
            else if(this.text == "Pause"){
                this.game.setPause();
            }
        }
    }

}

export default Button