# Entendendo o código

## Código

```
customElements.define("icon-star", class extends HTMLElement {})
```

### Destrinchando

| Código | Elemento | Explicação |
| :---: | --- | --- |
| customElements |  | Basicamente o que o nome diz, estamos criando um elemento novo customizado |
| define(name, constructor) | name | Estamos definindo o nome do novo elemento |
| define(name, constructor) | constructor | Neste tutorial, escrevemos **class extends HTMLElement** |
| constructor | class | Define que o novo elemento vai ser criado como uma classe |
| constructor | extends HTMLElement | Diz que, para esse elemento específico que estamos criando, ele tem a sua própria estrutura HTML, independente da página que será inserido futuramente |

## class extends HTMLElement {_código_}

```
connectedCallback()
```

### Destrinchando

| Código | Elemento | Explicação |
| :---: | --- | --- |
| connectedCallback |  | Método de implementação do novo elemento dentro da página que será inserida, ou seja, ele faz o **icon-star** rodar |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |