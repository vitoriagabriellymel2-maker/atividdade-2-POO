class Produto {
    constructor(previewElement) {
        this.previewElement = previewElement;
        this.ativo = true;

        this.atualizarVisual();

        this.previewElement.addEventListener("contextmenu", (event) => {
            event.preventDefault();
            this.alternarStatus();
        });
    }

    estaAtivo() {
        return this.ativo;
    }

    alternarStatus() {
        this.ativo = !this.ativo;
        this.atualizarVisual();
    }

    atualizarVisual() {
        if (this.ativo) {
            this.previewElement.style.border = "5px solid green";
        } else {
            this.previewElement.style.border = "5px dashed red";
        }
    }
}

const preview = document.getElementById("preview");
const produto = new Produto(preview);