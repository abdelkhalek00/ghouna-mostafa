let allOptions = document.querySelectorAll("aside .options .option");

for (let i = 0; i < allOptions.length; i++) {
    allOptions[i].addEventListener("click", function () {
        allOptions.forEach(option => option.classList.remove("bg-info"));
        allOptions.forEach(option => option.classList.remove("text-white"));

        this.classList.add("bg-info");
        this.classList.add("text-white");
    });
}