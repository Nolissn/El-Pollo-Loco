class MovableObject extends DrawableObject {
  speed = 0.15;
  otherDirection = false;
  speedY = 0;
  acceleration = 2.5;
  energy = 100;
  lastHit = 0;
  state;

  applyGravity() {
    setInterval(() => {
      if (this.isAboveGround() || this.speedY > 0) {
        this.y -= this.speedY;
        this.speedY -= this.acceleration;
      }
    }, 1000 / 25);
  }

  isAboveGround() {
    if (this instanceof ThrowableObject) {
      return true;
    }
    return this.y < 180;
  }

  isColliding(mo) {
    return (
      this.x + this.width > mo.x &&
      this.y + this.height > mo.y &&
      this.x < mo.x &&
      this.y < mo.y + mo.height
    );
  }

  hit() {
    this.energy -= 5;
    if (this.energy < 0) {
      this.energy = 0;
    } else {
      this.lastHit = new Date().getTime();
    }
  }

  isHurt() {
    let timepassed = new Date().getTime() - this.lastHit;
    timepassed = timepassed / 1000;
    return timepassed < 1;
  }

  isDead() {
    return this.energy == 0;
  }

  playAnimation(images) {
    let i = this.currentImage % images.length;
    let path = images[i];
    this.img = this.imageCache[path];
    this.currentImage++;
  }

  setState(newState) {
    if (this.state === newState) return;
    this.state = newState;
    this.currentImage = 0;
    this.lastFrameTime = 0;
  }

  playStateAnimation() {
    let animation = this.animations[this.state];
    if (!animation) return console.error(`Keine Animation für den State "${this.state}" gefunden`);
    if (!this.isNextFrameDue(animation)) return;
    this.showNextFrame(animation);
  }

  isNextFrameDue(animation) {
    let now = new Date().getTime();
    let timePerImage = (animation.seconds * 1000) / animation.images.length;
    if (now - this.lastFrameTime < timePerImage) return false;
    this.lastFrameTime = now;
    return true;
  }

  showNextFrame(animation) {
    let length = animation.images.length;
    let isFinished = !animation.loop && this.currentImage >= length;
    if (isFinished) return;
    let path = animation.images[this.currentImage % length];
    this.img = this.imageCache[path];
    this.currentImage++;
  }

  moveRight() {
    this.x += this.speed;
  }

  moveLeft() {
    this.x -= this.speed;
  }

  jump() {
    this.speedY = 30;
  }
}
