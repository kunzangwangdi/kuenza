let countBox = document.getElementById("count");
let count = 0;
let db;
async function wangcho() { 
   db = await $BSD.db.open("likeCount");
    let saveData = await db.get("likes");
    count = saveData || 0;
    countBox.innerText = count;
    
    
}
wangcho();

async function add() {
   count++;
   countBox.innerText = count;
    await db.set("likes", count);
    
    
   
}


//Read More
document.querySelectorAll(".read-more-btn").forEach(btn => {
    btn.addEventListener("click", function (e) {
        e.preventDefault();

        const moreText = this.parentElement.querySelector(".more-text");

        if (moreText.style.display === "inline") {
            moreText.style.display = "none";
            this.textContent = "Read More";
        } else {
            moreText.style.display = "inline";
            this.textContent = "Read Less";
        }
    });
});