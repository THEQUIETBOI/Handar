const video = document.getElementById('input');
const canvas = document.getElementById('output');
const data = document.getElementById('data');
const wow = document.getElementById('wow');
const startCameraBtn = document.getElementById('startCamera');
const wowctx = wow.getContext('2d');
const ctx = canvas.getContext('2d');
const land = [];

// Detect if device is Apple
function isAppleDevice() {
    const userAgent = navigator.userAgent;
    return /iPad|iPhone|iPod|Macintosh/.test(userAgent);
}

let cam;

function startCamera() {
    cam = new Camera(video, {
        onFrame: async () => {
            await hands.send({image: video});

        },
        width:640,
        height:480
    });
    cam.start();
}
function onresult(results){
    ctx.save();
    ctx.clearRect(0,0, canvas.width, canvas.height);
    ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

    
    if(results.multiHandLandmarks) {
        for(const landmarks of results.multiHandLandmarks){
            data.textContent = JSON.stringify(landmarks[8]);
            land.push(JSON.stringify(landmarks));
            
            drawConnectors(ctx, landmarks, HAND_CONNECTIONS,{color: '#00FF00', lineWidth: 5});
            drawLandmarks(ctx, landmarks,{color: '#FF0000', lineWidth: 2});



        }
    }

    ctx.restore();
}


const hands = new Hands({locateFile: (file) => {
    return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;

}})

hands.setOptions({
    maxNumHands: 2,
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.5
})
hands.onResults(onresult);

// Handle Apple device camera start
if (isAppleDevice()) {
    startCameraBtn.style.display = 'block';
    startCameraBtn.addEventListener('click', startCamera);
} else {
    startCamera();
}

console.log(land)