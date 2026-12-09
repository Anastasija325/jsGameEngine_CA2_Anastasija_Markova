import GameObject from "../engine/gameobject.js"

class healthBar extends GameObject{

    constructor(x, y, w, h, relative, maxHealth, color = '#bb6cff'){
        super(x,y);
        this.width = w;
        this.height = h;
        this.maxHealth = maxHealth;
        this.currentHealth = maxHealth;
        this.color = color;
        this.relativeHealth = relative;
    }

    draw(ctx){
        let camera = this.relativeHealth;
        ctx.fillStyle = 'black';
        ctx.fillRect(camera.x+this.x, camera.y+this.y, this.width, this.height);
        let hbw = (this.width * this.currentHealth / this.maxHealth) - 4;
        ctx.fillStyle = this.color;
        ctx.fillRect(camera.x+this.x+2, camera.y+this.y+2, hbw, this.height-4);
    }

    setCurrentHealth(ch){
        this.currentHealth = ch;
    }

}

export default healthBar