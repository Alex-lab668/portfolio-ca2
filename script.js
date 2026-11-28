function filterProjects(category) {

    const projects = document.getElementsByClassName("project");

    for (let i = 0; i < projects.length; i++) {

        if (category === "all" || projects[i].getAttribute("data-category") === category) {
            projects[i].style.display = "block";
        } else {
            projects[i].style.display = "none";
        }

    }
}

function showMore() {

    document.getElementById("moreAbout").innerHTML =
        "I am interested in starting a career in software development cloud technology AI or another area of IT.";

}