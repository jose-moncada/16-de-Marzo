function add(id){
    if(id == 1){
        document.getElementById("recomendacion").innerHTML += `
            <div class="producto">
                <h2>Audífonos de Diadema KALLEY Inalámbricos Bluetooth On Ear K-AN1 Negro</h2>
                <img src="https://www.kalley.com.co/medias/7705946477949-001-750Wx750H?context=bWFzdGVyfGltYWdlc3wxOTQxNnxpbWFnZS93ZWJwfGFHTTJMMmcwTlM4eE5ETTFNek00TXpRNE9UVTJOaTgzTnpBMU9UUTJORGMzT1RRNVh6QXdNVjgzTlRCWGVEYzFNRWd8Mzk4NjZmMWU5NjkyODJlYmI5ZTNlZjQ4MzQzZDA5YTkxYmNmN2VjMDU2ZDVmOWRjMmMzN2JjNmQ5ZjEwM2Y0ZA" alt="audifonos inalambricos" height="150px">
                <h3>$74.990,00</h3>
                <button class="addToCar">🛒 Añadir al carrito</button>
            </div>
            `
    }else if(id == 2){
        document.getElementById("recomendacion").innerHTML += `
            <div class="producto">
                <h2>Ratón con cable USB RGB e-sports Gaming Mouse portátil Windows iOS</h2>
                <img src="https://ae-pic-a1.aliexpress-media.com/kf/S2673b37bc5274559ba7b3a57efe5bcf2i.jpg?has_lang=1&ver=1_220x220q75.jpg_.avif" alt="mouse" height="150px">
                <h3>$21.990,00</h3>
                <button class="addToCar">🛒 Añadir al carrito</button>
            </div>
            `
    }else if(id == 3){
        document.getElementById("recomendacion").innerHTML += `
            <div class="producto">
                <h2>Barra de Sonido KALLEY<br>K-ABS50W Negro/Gris con detalles blancos</h2>
                <img src="https://www.kalley.com.co/medias/7705946952125-001-750Wx750H?context=bWFzdGVyfGltYWdlc3wyMjc0fGltYWdlL3dlYnB8YURoakwyaGlNaTh4TkRNek16QTVNekU0TXpVeE9DODNOekExT1RRMk9UVXlNVEkxWHpBd01WODNOVEJYZURjMU1FZ3xiNTFhMzgyNDUxNmRiNTdiZDAyMjllYTZhY2FkMGNlMGFiNTdkYTUzMjIzNGI2NDQ1MjU2NDVlMTQ0MTYzNjg0" alt="bds" height="150px">
                <h3>$269.990,00</h3>
                <button class="addToCar">🛒 Añadir al carrito</button>
            </div>
            `
    }else if(id == 4){
        document.getElementById("recomendacion").innerHTML += `
            <div class="producto">
                <h2>RÖDFLIK - IKEA<br>Lámpara de pie / lectura, beige claro</h2>
                <img src="https://www.ikea.com/co/es/images/products/roedflik-lampara-de-pie-lectura-beige-claro__1232751_pe916596_s5.jpg?f=u" alt="ldl" height="150px">
                <h3>$149.990,00</h3>
                <button class="addToCar">🛒 Añadir al carrito</button>
            </div>
            `
    }else if(id == 5){
        document.getElementById("recomendacion").innerHTML += `
            <div class="producto">
                <h2>Control Inalámbrico Original Xbox Rojo para Xbox Series X y Series S</h2>
                <img src="https://media.falabella.com/falabellaCO/11866964_4/w=1000,h=1000,fit=pad" alt="contol adicional" height="150px">
                <h3>$349.990,00</h3>
                <button class="addToCar">🛒 Añadir al carrito</button>
            </div>
            `
    }else{
        document.getElementById("recomendaciones")
    }
}