function showDate(){

    let today = new Date();

    let date = today.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    document.getElementById("currentDate").innerHTML = date;
}

showDate();
