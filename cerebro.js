const btnGrabar = document.getElementById('btnGrabar');
const btnCancelar = document.getElementById('btnCancelar');

let mediaRecorder;
let media;

btnGrabar.addEventListener('click', async () => {
    media = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 30 } } });

    mediaRecorder = new MediaRecorder(media, { mimeType: 'video/webm;codecs=vp8,opus' });
    mediaRecorder.start();

    const [video] = media.getVideoTracks();
    video.addEventListener("ended", () => { mediaRecorder.stop(); });

    mediaRecorder.addEventListener('dataavailable', (e) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(e.data);
        link.download = "captura.webm";
        link.click();
    });
})

btnCancelar.addEventListener('click', () => {
    if(mediaRecorder && mediaRecorder.state !== "inactive"){ mediaRecorder.stop(); }

    if(media){ media.getTracks().forEach(track => track.stop()) }
})