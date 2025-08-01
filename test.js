// let username=prompt("ENTER YOUR NAME")
// alert("THANKS FOR VISITING OUR WEBSITE " +username+ " @|@")

// setTimeout(()=>{
// let a = prompt("CAN YOU RATE YOUR EXPERINCE WITH THE WEBSITE FOR A SCALE OF '10'<@@>")
// if (a>=0 && a<=10) {
//         localStorage.setItem("rating", a)
// }

// let c = confirm("Do you want to delete your RATING")
// if (c) {
//         localStorage.removeItem("rating")
//         alert("Rating deleted successfully!")
// }
// },4000)
function scrollToTop(){
        window,scrollTo({top:0, behavior:'smooth' })
}

function contact(){
        alert("U Can Contact To This Number '1234567890'")
}

function toggleMode(){
        const body=document.body
        body.classList.toggle('dark-mode')

        const btn=document.querySelector('.toggle-btn')
        if (body.classList.contains('dark-mode')) {
        btn.textContent = '☀️';
      } else {
        btn.textContent = '🌙';
      }
}

fetch('https://codeforces.com/api/contest.list')
  .then(response => response.json())
  .then(data => {
    const contests = data.result;
    const container = document.getElementById("contestCards");

    contests.forEach(contest => {
      const startTime = new Date(contest.startTimeSeconds * 1000);
      const durationHours = (contest.durationSeconds / 3600).toFixed(2);

      // Create a card
      const card = document.createElement("div");
      card.className = "card";
      card.style.cursor = "pointer";

      // Construct the contest URL using contest.id
      const contestUrl = `https://codeforces.com/contest/${contest.id}`;

      // Make the entire card clickable
      card.addEventListener("click", () => {
        window.open(contestUrl, "_blank");
      });

      card.innerHTML = `
        <h3>${contest.name}</h3>
        <p><strong>Start:</strong> ${startTime.toLocaleString()}</p>
        <p><strong>Duration:</strong> ${durationHours} hrs</p>
        <p><strong>Contest ID:</strong> ${contest.id}</p>
        <span class="status ${contest.phase}">${contest.phase}</span>
      `;

      container.appendChild(card);
    });
  })
  .catch(error => {
    console.error("Error loading contests:", error);
    document.getElementById("contestCards").innerHTML = `<p style="color:red;">Failed to load contests.</p>`;
  });