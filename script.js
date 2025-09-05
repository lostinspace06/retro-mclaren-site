let mclaren = null;  // Link to the model, updated from main.js if desired

const backBtn = document.getElementById('backBtn');
const forwardBtn = document.getElementById('forwardBtn');
const butionBtn1 = document.getElementById('butionBtn1');
const butionBtn2 = document.getElementById('butionBtn2');
const wireframeCheck = document.getElementById('wireframeCheck');
const orangeBtn = document.getElementById('orangeBtn');
const textBtn = document.getElementById('textBtn');
const counterEl = document.getElementById('counter');
const infoText = document.getElementById('infoText');

let counter = 99;
counterEl.textContent = counter;

backBtn.addEventListener('click', () => {
  alert('Use mouse drag on the car to rotate.');
});

forwardBtn.addEventListener('click', () => {
  alert('Use mouse drag on the car to rotate.');
});

butionBtn1.addEventListener('click', () => {
  if(mclaren) {
    mclaren.traverse(child => {
      if(child.isMesh && child.material) child.material.color.set('#ff0000');
    });
  }
});

butionBtn2.addEventListener('click', () => {
  if(mclaren) {
    mclaren.traverse(child => {
      if(child.isMesh && child.material) child.material.color.set('#0000ff');
    });
  }
});

wireframeCheck.addEventListener('change', (e) => {
  if(mclaren) {
    mclaren.traverse(child => {
      if(child.isMesh && child.material) child.material.wireframe = e.target.checked;
    });
  }
});

orangeBtn.addEventListener('click', () => {
  alert('No auto rotation. Use mouse drag!');
});

textBtn.addEventListener('click', () => {
  if(infoText.style.display === 'none' || infoText.style.display === '') {
    infoText.style.display = 'block';
  } else {
    infoText.style.display = 'none';
  }
});
