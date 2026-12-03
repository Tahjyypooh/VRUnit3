class Spongebob{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.dy = 0.1
        this.obj = spongebobTemplate.cloneNode(true);
        this.obj.addEventListener("click", ()=> {
            this.launch = true;
        })


        this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});
    scene.append(this.obj);
}

fly(){
    if(this.launch){
    this.y+= this.dy;
    this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});
    }
}

}