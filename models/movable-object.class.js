/**
 * An animation that belongs to a state.
 * @typedef {Object} StateAnimation
 * @property {string[]} images - The image paths of the animation.
 * @property {number} seconds - The duration of one run in seconds.
 * @property {boolean} loop - Whether the animation repeats.
 */

class MovableObject extends DrawableObject {
  speed = 0.15;
  otherDirection = false;
  speedY = 0;
  acceleration = 2.5;
  energy = 100;
  lastHit = 0;
  state;
  stateStartTime = 0;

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
    return timepassed < 0.6;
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

  /**
   * Changes the state and restarts the animation.
   * Does nothing if the state stays the same.
   * @param {string} newState - The new state.
   */
  setState(newState) {
    if (this.state === newState) return;
    this.state = newState;
    this.stateStartTime = new Date().getTime();
    this.currentImage = 0;
    this.lastFrameTime = 0;
  }

  /**
   * Plays the animation of the current state.
   * Skips showNextFrame() if isNextFrameDue() returns false.
   * Logs an error if the state has no animation.
   */
  playStateAnimation() {
    let animation = this.animations[this.state];
    if (!animation)
      return console.error(
        `Keine Animation für den State "${this.state}" gefunden`,
      );
    if (!this.isNextFrameDue(animation)) return;
    this.showNextFrame(animation);
  }

  /**
   * Checks whether the next image of the current state's animation is due and saves the current time if it is.
   * @param {StateAnimation} animation - The animation of the current state.
   * @returns {boolean} True if the next image is due.
   */
  isNextFrameDue(animation) {
    let now = new Date().getTime();
    let timePerImage = (animation.seconds * 1000) / animation.images.length;
    if (now - this.lastFrameTime < timePerImage) return false;
    this.lastFrameTime = now;
    return true;
  }

  /**
   * Shows the next image of the animation.
   * Animations without a loop stop at their last image, because isFinished is only true when loop is false and the current image index is greater than or equal to the number of images.
   * @param {StateAnimation} animation - The animation of the current state.
   */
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
