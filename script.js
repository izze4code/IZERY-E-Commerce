let produks = document.getElementById('produk')
let APIproduk = 'https://dummyjson.com/products'
// let semuaProduk = []


async function allProduk() {
    try {
        let response = await fetch(APIproduk)
        let data = await response.json();

        console.log(data.products)

        semuaProduk = data.products

        data.products.forEach((produk) => {
            produks.innerHTML += `
            <div class="box">
                <img src="${produk.thumbnail}" width="150" alt="${produk}"/>
                <h3 class="title">${produk.title}</h3>
                <p class="deskripsi">${produk.description}</p>
                <br>
                <p onclick="confirm('Price: $${produk.price}')" class="price">$${produk.price}</p>            
                <span class="category">${produk.category}</span>
            </div>`
        })
        

    }    catch {
        console.log("Error nih : " + error)
    }
}

allProduk()



function tampilkanProduk(daftarProduk) {
    produks.innerHTML = ''

    if (daftarProduk.length === 0) {
        produks.innerHTML = '<p style="text-align:center; grid-column:1/-1; font-size:18px; color:#c8aa6e;">Produk tidak ditemukan.</p>'
        return
    }

    daftarProduk.forEach(function(produk) {
        produks.innerHTML += `
            <div class="box">
                <img src="${produk.thumbnail}" width="150" alt="${produk.title}"/>
                <h3 class="title">${produk.title}</h3>
                <p class="deskripsi">${produk.description}</p>
                <br>
                <p onclick="confirm('Price: $${produk.price}')" class="price">$${produk.price}</p>            
                <span class="category">${produk.category}</span>
            </div>`
    })
}

searchInput.addEventListener('input', function() {
    keyword = searchInput.value.toLowerCase()

    let hasilFilter = semuaProduk.filter(function(produk) {
        let cocokNama = produk.title.toLowerCase().includes(keyword)
        let cocokKategori = produk.category.toLowerCase().includes(keyword)
        return cocokNama || cocokKategori 
    })

    tampilkanProduk(hasilFilter)
})




let rekom = document.querySelector('.rekom');

rekom.addEventListener('click', function() {
        window.location.href = "#produk";
    });