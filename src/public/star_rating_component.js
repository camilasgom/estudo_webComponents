/*
    Destrinchando "customElements.define("icon-star", class extends HTMLElement"
        customElements
            Basicamente o que o nome diz, estamos criando um elemento novo customizado

        define(name, constructor)
            - Name: Estamos definindo o nome do novo elemento
            - Construtor (class extends HTMLElement):
                - class: Define que o novo elemento vai ser criado como uma classe
                - extends HTMLElement: Diz que, para esse elemento específico que estamos criando, ele tem a sua própria estrutura HTML, independente da página que será inserido futuramente.

        connectedCallback()
            Método de implementação do novo elemento dentro da página que será inserida, ou seja, ele faz o **icon-star** rodar
*/

class StarRatingComponent extends HTMLElement {
    constructor() {             // se colocar constructos(), o super() DEVE SEMPRE SER A PRIMEIRA LINHA... sei lá pq
        super();
        this.root = this.attachShadow({mode: "open"});
    }
    connectedCallback() {
        this.innerHTML = `
            <template id="star-rating-template">
                <ul class="rating">
                    <li><icon-star class="active" /></li>
                    <li><icon-star class="active" /></li>
                    <li><icon-star class="active" /></li>
                    <li><icon-star class="active" /></li>
                    <li><icon-star class="active" /></li>
                </ul>

                <style>
                    :host {
                        display: inline-block;
                        --stars-color: silver;
                        --stars-color-active: orangered;
                    }
                    
                    ul.rating {
                        list-style: none;
                        padding: 0;
                        display: flex;
                    }

                    icon-star {
                        font-size: 24px;
                        color: var(--stars-color);
                    }

                    icon-star.active {
                        color: var(--stars-color-active);
                    }
                </style>
            </template>
        `;
        const t = document.getElementById("star-rating-template");
        const content = t.content.cloneNode(true);
        this.root.appendChild(content);
        this.render();
    }
    static get observedAttributes() {
        return ["value"];
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if (name=="value") {
            this.render();
        }
    }
    render() {
        const value = parseInt(this.getAttribute("value")) ?? 0;
        const stars = this.root.querySelectorAll("icon-star");
        this.ariaLabel = `${value} of 5 stars`;
        for (let i=0; i<stars.length; i++) {
            stars[i].className = (i<value) ? "active" : "";
        }
    }
};

customElements.define("star-rating", StarRatingComponent);

// Custom Element
customElements.define("icon-star", class extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `★`
    }
});