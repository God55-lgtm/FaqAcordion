function toggleAnswer(questionNumber) {
  // Definir los contenidos para cada pregunta
  const contents = {
    1: "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for all levels and ideal for portfolio building.",
    2: "Yes, Frontend Mentor offers both free and premium coding challenges, with the free option providing access to a range of projects suitable for all skill levels.",
    3: "Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent way to showcase your skills to potential employers!",
    4: "The best place to get help is inside Frontend Mentor's Discord community. There's a help channel where you can ask questions and seek support from other community members.",
  };
  // Obtener el elemento de contenido correspondiente
  const contentElement = document.getElementById(`content${questionNumber}`);

  // Verificar si ya existe un párrafo de respuesta
  let answerParagraph = contentElement.querySelector(".answer-paragraph");

  if (answerParagraph) {
    // Si ya existe, lo eliminamos (toggle)
    contentElement.removeChild(answerParagraph);
    const button = contentElement.parentElement.querySelector("button");
    button.innerHTML = `<img src="./assets/images/icon-plus.svg" alt="" width="35px" height="20px" />`;
  } else {
    // Si no existe, creamos el párrafo y lo agregamos
    answerParagraph = document.createElement("p");
    answerParagraph.className = "answer-paragraph mt-2 text-gray-600";
    answerParagraph.textContent = contents[questionNumber];
    contentElement.appendChild(answerParagraph);

    // Cambiar el icono a minus
    const button = contentElement.parentElement.querySelector("button");
    button.innerHTML = `<img src="./assets/images/icon-minus.svg" alt="" width="30" height="30" />`;
  }
}
