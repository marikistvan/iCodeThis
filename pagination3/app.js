let myProducts = [];
const productName = document.getElementById("productName");
const productPhoto = document.getElementById("productPhoto");
const productPrice = document.getElementById("productPrice");

const maxProducts = 10;
let actualPage = 1;

getProducts();

const nextElement = document.getElementById("nextItem");
const previousElem = document.getElementById("previousItem");

document.querySelectorAll("button.pagin").forEach(btn => {
    btn.addEventListener("click", () => {
        setItemById(btn.id);
        btn.classList.add("text-[black]");
        btn.classList.add("font-bold");
        btn.classList.add("italic");
    });
});

nextElement.addEventListener("click", () => {
    nextItem();
})

previousElem.addEventListener("click", () => {
    previousItem();
})

async function getProducts() {
    return fetch(`https://dummyjson.com/products?limit=${maxProducts}&skip=0&select=title,price,images`)
        .then(res => res.json())
        .then(data => {
            data.products.forEach((element) => {
                myProducts.push(element);
            });
            setActualProduct();
        })
        .then(setPagination());
}

function setPagination() {
    let html = `<li class="text-center border border-[#0d3b66] rounded-full w-7 h-7 text-md hover:bg-[#457b9d]"><button id="previousItem">&laquo;</button></li>`;
    for (let i = 0; i < maxProducts; i++) {
        html += `<li><button class="pagin border border-[#0d3b66] rounded-full w-7 h-7 text-md hover:bg-[#457b9d]" id="${i+1}">${i + 1}</button></li>`;
    }
    html += `<li class="text-center border border-[#0d3b66] rounded-full w-7 h-7 text-md hover:bg-[#457b9d]"><button id="nextItem">&raquo</button></li>`;
    pagination.innerHTML = html;
}

function nextItem() {
    if ((actualPage + 1) < maxProducts) {
        actualPage += 1;
    }
    setActualProduct();
}

function setItemById(id) {
    const previousPagin = document.querySelectorAll("button.pagin")[actualPage - 1];
    previousPagin.classList.remove("text-[black]");
    previousPagin.classList.remove("font-bold");
    previousPagin.classList.remove("italic");
    actualPage = Number(id);
    setActualProduct();
}

function previousItem() {
    const previousPagin = document.querySelectorAll("button.pagin")[actualPage-1];
    previousPagin.classList.remove("text-[black]");
    previousPagin.classList.remove("font-bold");
    previousPagin.classList.remove("italic");
    if ((actualPage - 1) > 0) {
        actualPage -= 1;
    }
    setActualProduct();
}

function setActualProduct() {
    if (actualPage > 1) {
        const previousPagin = document.querySelectorAll("button.pagin")[actualPage - 2];
        previousPagin.classList.remove("text-[black]");
        previousPagin.classList.remove("font-bold");
        previousPagin.classList.remove("italic");
    }
    const actualPagin = document.querySelectorAll("button.pagin")[actualPage - 1];
    actualPagin.classList.add("text-[black]");
    actualPagin.classList.add("font-bold");
    actualPagin.classList.add("italic");
    productName.textContent = myProducts[actualPage - 1].title;
    productPrice.textContent = '$' + myProducts[actualPage - 1].price;
    productPhoto.setAttribute("src", myProducts[actualPage - 1].images[0]);
}

