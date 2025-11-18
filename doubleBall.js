class doubelBall {

  constructor(posX, posY){
    this.x = posX;
    this.y = posY;
    this.d = random(30, 100);

    this.xDir = random(-1, 1);
    this.yDir = random(-1, 1);

    this.r = random(255);
    this.g = random(255);
    this.b = random(255);

    this.gen = 0;
  }

  display(r, g, b, d){
   

    fill(this.r, this.g, this.b);
    circle(this.x, this.y, this.d);

    fill(this.r + 30, this.g + 50, this.b + 10);
    circle(this.x + 20, this.y, this.d / 2); // offset was undefined
  }

  update(speed){
    this.x += this.xDir * speed;
    this.y += this.yDir * speed;
  }

  keepInCanvas(){
    if (this.x > width || this.x < 0){
      this.xDir *= -1;
    }
    if (this.y > height || this.y < 0){
      this.yDir *= -1;
    }
  }

  shouldSplit() {
    let hit = false;

    if (this.x > width || this.x < 0){
      this.xDir *= -1;
      hit = true;
    }
    if (this.y > height || this.y < 0){
      this.yDir *= -1;
      hit = true;
    }

    if (this.generation > 6) return false; // fractal depth limit

    return (hit && this.d > MIN_D * 1.5);
}

}