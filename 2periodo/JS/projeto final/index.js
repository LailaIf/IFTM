function desenharLanterna() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Escurece o quarto inteiro
    ctx.fillStyle = "rgba(0, 0, 0, 0.94)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Centro do personagem
    let centroX = x + personagem.offsetWidth / 2;
    let centroY = y + personagem.offsetHeight / 2;

    // Direção da lanterna
    let angulo = Math.atan2(
        mouseY - centroY,
        mouseX - centroX
    );

    // Tamanho do feixe
    let distancia = 280;
    let abertura = 0.30;

    // Pontas do cone de iluminação
    let x1 = centroX + Math.cos(angulo - abertura) * distancia;
    let y1 = centroY + Math.sin(angulo - abertura) * distancia;

    let x2 = centroX + Math.cos(angulo + abertura) * distancia;
    let y2 = centroY + Math.sin(angulo + abertura) * distancia;

    // Remove a escuridão na região iluminada
    ctx.globalCompositeOperation = "destination-out";

    ctx.beginPath();
    ctx.moveTo(centroX, centroY);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.closePath();
    ctx.fill();
}

desenharLanterna();