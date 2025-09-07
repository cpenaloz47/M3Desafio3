

    const coloresOriginales = {
      divAzul: "blue",
      divRojo: "red",
      divVerde: "green",
      divAmarillo: "yellow"
    };


    Object.keys(coloresOriginales).forEach(id => {
      const div = document.getElementById(id);
      div.addEventListener("click", () => {
        if (div.style.backgroundColor === "black") {
          div.style.backgroundColor = coloresOriginales[id]; // vuelve al original
        } else {
          div.style.backgroundColor = "black"; // cambia a negro
        }
      });
    });
