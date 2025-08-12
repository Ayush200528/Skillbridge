let protocol = null;
let currentStep = 0;

async function loadProtocol() {
    try {
        const res = await fetch("protocols/bandage_01.json");
        protocol = await res.json();
        currentStep = 0;
        updateUI();
    } catch (e) {
        console.error("Failed to load protocol", e);
    }
}

function updateUI() {
    if (!protocol) return;
    const step = protocol.steps[currentStep];
    document.getElementById("step-title").textContent = `${step.index+1}. ${step.title}`;
    document.getElementById("step-text").textContent = step.text;
    document.getElementById("prev-btn").disabled = currentStep === 0;
    document.getElementById("next-btn").disabled = currentStep === protocol.steps.length - 1;
}

function nextStep() {
    if (currentStep < protocol.steps.length - 1) {
        currentStep++;
        updateUI();
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        updateUI();
    }
}

function initCamera() {
    const video = document.getElementById('camera');
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
        .then(stream => {
            video.srcObject = stream;
        })
        .catch(err => {
            console.error("Camera access denied", err);
        });
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("next-btn").addEventListener("click", nextStep);
    document.getElementById("prev-btn").addEventListener("click", prevStep);
    initCamera();
    loadProtocol();
});