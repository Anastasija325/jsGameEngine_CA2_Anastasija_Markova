// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  enemyProjectile: new Image(),
  collectible: new Image(),// The Image instance for the enemy.
  tile: new Image(),
  checkpoint: new Image(),
  projectile: new Image(),
  powerUp: new Image()
};

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  shoot: new Audio('./resources/Sound/shoot.mp3'), // The file path of the jump sound.
  pickup: new Audio('./resources/Sound/pickup.mp3'), // The file path of the collect sound.
  background: new Audio('./resources/Sound/42 - Ways Lost (Blockrock Final).mp3'),
  // Add more audio file paths as needed
};

// Set the source of the player image.
Images.player.src = './resources/images/player/AgentBlack.png'; // Update the image path
Images.tile.src = './resources/images/Ground/GrassCliffMid.png';

// Set the source of the enemy image.
Images.enemy.src = './resources/images/enemy/generalChrome.png'; // Update the image path
Images.enemyProjectile.src = './resources/images/enemyProjectile/enemyBullet.png';
Images.collectible.src = "./resources/images/collectible/Sunflower.png";
Images.checkpoint.src = "./resources/images/checkpoint/Checkpoint.png";
Images.projectile.src = './resources/images/enemyProjectile/enemyBullet.png';
Images.powerUp.src = './resources/images/PowerUp/Jolene Mecha PoweredDown.png'
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
