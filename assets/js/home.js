window.addEventListener("scroll", function () {
  const header = document.querySelector("header");

  if (window.scrollY >= 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

const hostname = "assets/data/alumni.json";

document.addEventListener("DOMContentLoaded", function () {
	const header = document.querySelector("header");
	    const navbarCollapse = document.getElementById("navbarSupportedContent");

	    // When the menu is shown (opened)
	    navbarCollapse.addEventListener("show.bs.collapse", function () {
	      header.classList.add("scrolled");
	    });

	    // When the menu is hidden (closed)
	    navbarCollapse.addEventListener("hide.bs.collapse", function () {
	      header.classList.remove("scrolled");
	    });
  // countdown
  const countdown = () => {
    const countdownDate = new Date("September 17, 2025 10:00:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = countdownDate - now;

      if (distance < 0) {
        clearInterval(interval);
        document.getElementById("countdown").innerHTML = "Election Started!";
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      document.getElementById("days").innerText = days;
      document.getElementById("hours").innerText = hours
        .toString()
        .padStart(2, "0");
      document.getElementById("minutes").innerText = minutes
        .toString()
        .padStart(2, "0");
      document.getElementById("seconds").innerText = seconds
        .toString()
        .padStart(2, "0");
    }, 1000);
  };

  countdown();

  // fetch data
  const container = document.getElementById("recents-alumni-members");

  fetch(`${hostname}`)
    .then((response) => response.json())
    .then((data) => {
		
		document.getElementById("totalAlumni").textContent = data.length;
		
		const uniqueEmployers = new Set();
		data.forEach((a) => {
		  if (a.CURRENT_EMPLOYER && a.CURRENT_EMPLOYER.trim() !== "" && a.CURRENT_EMPLOYER.trim().toLowerCase() !== "na") {
		    uniqueEmployers.add(a.CURRENT_EMPLOYER.trim());
		  }
		});
		document.getElementById("industryCount").textContent = uniqueEmployers.size;
		
      container.innerHTML = "";
      if (!data || data.length === 0) {
        container.innerHTML = `
          <div class="col-12 text-center">
            <p class="text-muted fs-5">You can be the first member!</p>
          </div>
        `;
        return;
      }

	  data.forEach((alumni) => {
	    const col = document.createElement("div");
	    col.className = "col-lg-3 col-md-4 col-sm-6 mb-4";

	    const profileLink = alumni.LINKEDIN_PROFILE && alumni.LINKEDIN_PROFILE.trim() !== "";

	    const content = `
	      <div class="img_wrapper_alumni">
	        ${profileLink ? `<a href="${alumni.LINKEDIN_PROFILE}" target="_blank">` : ""}
	          <img
	            src="${alumni.PROFILE_PHOTO}"
	            alt="${alumni.F_NAME}"
	          />
	          <div class="layer_content text-center">
	            <h4 class="mb-0">${alumni.F_NAME}</h4>
	            <p class="mb-0">${alumni.DEPARTMENT_MAJOR}</p>
	          </div>
	        ${profileLink ? `</a>` : ""}
	      </div>
	    `;

	    col.innerHTML = content;
	    container.appendChild(col);
	  });
    })
    .catch((error) => {
      console.error("Error fetching alumni data:", error);
      container.innerHTML = `
        <div class="col-12 text-center text-danger">
          <p>Failed to load alumni data.</p>
        </div>
      `;
    });
});
