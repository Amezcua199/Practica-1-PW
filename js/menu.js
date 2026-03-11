let menu_nav = document.getElementById("menu_nav");
let menu_nuevo = `<nav class="menu_items" id="menu_nav">
        <ul>
            <li><a href="pages/oferta1.html">oferta1</a></li>
            <li><a href="pages/oferta2.html">oferta2</a></li>
            <li><a href="pages/oferta3.html">oferta3</a></li>
        </ul>
    </nav>`;

menu_nav.innerHTML = '';
menu_nav.innerHTML = menu_nuevo;