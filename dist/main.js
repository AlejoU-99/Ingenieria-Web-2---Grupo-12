const sections = document.querySelectorAll(".page-section");
const links = document.querySelectorAll(".nav-link");

function showSection(id){

    sections.forEach(section => section.classList.remove("active"));

    document.querySelector(id).classList.add("active");

    links.forEach(link => link.classList.remove("active"));

    document.querySelector(`[href="${id}"]`)?.classList.add("active");

}

links.forEach(link => {

    link.addEventListener("click", e => {

        const id = link.getAttribute("href");

        if(id.startsWith("#")){

            e.preventDefault();

            showSection(id);

        }

    });

});