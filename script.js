const jobsContainer = document.getElementById("jobs-container");

const totalCount = document.getElementById("total-count");
const interviewCount = document.getElementById("interview-count");
const rejectedCount = document.getElementById("rejected-count");

const jobsCount = document.getElementById("jobs-count");

const tabButtons = document.querySelectorAll(".tab-btn");


// ==========================================
// CURRENT TAB
// ==========================================

let currentTab = "all";


// ==========================================
// RENDER JOBS
// ==========================================

function renderJobs() {

  let filteredJobs = [];

  // All jobs
  if (currentTab === "all") {

    filteredJobs = jobs;

  }

  // Interview jobs
  else if (currentTab === "interview") {

    filteredJobs = jobs.filter(
      job => job.status === "interview"
    );

  }

  // Rejected jobs
  else if (currentTab === "rejected") {

    filteredJobs = jobs.filter(
      job => job.status === "rejected"
    );

  }


  // Clear previous cards

  jobsContainer.innerHTML = "";


  // Empty state

  if (filteredJobs.length === 0) {

    jobsContainer.innerHTML = `

      <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-10 text-center">

        <div class="text-5xl mb-4">
          📋
        </div>

        <h3 class="text-xl font-bold text-slate-700">
          No jobs Available
        </h3>

        <p class="text-sm text-slate-500 mt-2">
          There are no jobs available in this category.
        </p>

      </div>

    `;

    updateCounts();

    return;
  }


  // Create cards

  filteredJobs.forEach(job => {

    const card = document.createElement("div");

    card.className = `
      bg-white
      rounded-2xl
      p-6
      shadow-sm
      border
      border-slate-200
    `;


    card.innerHTML = `

      <!-- Card Header -->

      <div class="flex items-start justify-between gap-3">

        <div>

          <h3 class="text-xl font-bold text-slate-800">
            ${job.companyName}
          </h3>

          <p class="text-indigo-600 font-semibold mt-1">
            ${job.position}
          </p>

        </div>


        ${
          job.status === "interview"
            ? `
              <span class="badge badge-success">
                Interview
              </span>
            `
            : job.status === "rejected"
            ? `
              <span class="badge badge-error">
                Rejected
              </span>
            `
            : ""
        }

      </div>


      <!-- Job Information -->

      <div class="flex flex-wrap gap-3 mt-4">

        <span>
          ${job.location}
        </span>

        <span>
          • ${job.type}
        </span>

        <span>
         • ${job.salary}
        </span>

      </div>
      

      <div class="flex flex-col sm:flex-row gap-3 mt-6">

        <button class="btn btn-success btn-outline" onclick="changeStatus(${job.id}, 'Not Applied')">
          Not Applied
        </button>

      </div>


      
      <!-- Description -->

      <p class="text-sm text-slate-500 leading-6 mt-4">
        ${job.description}
      </p>



      <!-- Buttons -->

      <div class="flex flex-col sm:flex-row gap-3 mt-6">

        <button
          class="btn btn-success btn-outline flex-1"
          onclick="changeStatus(${job.id}, 'interview')"
        >
          Interview
        </button>


        <button
          class="btn btn-error btn-outline flex-1"
          onclick="changeStatus(${job.id}, 'rejected')"
        >
          Rejected
        </button>

      </div>

    `;


    jobsContainer.appendChild(card);

  });


  updateCounts();

}


// ==========================================
// CHANGE JOB STATUS
// ==========================================

function changeStatus(jobId, newStatus) {

  const job = jobs.find(
    job => job.id === jobId
  );


  if (!job) {
    return;
  }


  // Change status

  job.status = newStatus;


  /*
    যদি All tab থেকে status change করি,
    তাহলে All tab-এই থাকব।

    Interview tab থেকে Rejected করলে
    Rejected tab automatically open হবে।

    Rejected tab থেকে Interview করলে
    Interview tab automatically open হবে।
  */

  if (
    currentTab === "interview" &&
    newStatus === "rejected"
  ) {

    currentTab = "rejected";

  }


  if (
    currentTab === "rejected" &&
    newStatus === "interview"
  ) {

    currentTab = "interview";

  }


  updateActiveTab();

  renderJobs();

}


// ==========================================
// DELETE JOB
// ==========================================

function deleteJob(jobId) {

  const index = jobs.findIndex(
    job => job.id === jobId
  );


  if (index === -1) {
    return;
  }


  const confirmDelete = confirm(
    "Are you sure you want to delete this job?"
  );


  if (!confirmDelete) {
    return;
  }


  // Delete job

  jobs.splice(index, 1);


  // Render again

  renderJobs();

}


// ==========================================
// UPDATE DASHBOARD COUNTS
// ==========================================

function updateCounts() {

  // Total

  const totalJobs = jobs.length;


  // Interview

  const interviewJobs = jobs.filter(
    job => job.status === "interview"
  ).length;


  // Rejected

  const rejectedJobs = jobs.filter(
    job => job.status === "rejected"
  ).length;


  // Dashboard

  totalCount.innerText = totalJobs;

  interviewCount.innerText = interviewJobs;

  rejectedCount.innerText = rejectedJobs;


  // Current tab jobs count

  if (currentTab === "all") {

    jobsCount.innerText = totalJobs;

  }

  else if (currentTab === "interview") {

    jobsCount.innerText = interviewJobs;

  }

  else if (currentTab === "rejected") {

    jobsCount.innerText = rejectedJobs;

  }

}


// ==========================================
// TAB FUNCTIONALITY
// ==========================================

tabButtons.forEach(button => {

  button.addEventListener("click", () => {

    // Get selected tab

    currentTab = button.dataset.tab;


    // Change active button

    updateActiveTab();


    // Render selected jobs

    renderJobs();

  });

});


// ==========================================
// ACTIVE TAB
// ==========================================

function updateActiveTab() {

  tabButtons.forEach(button => {

    if (button.dataset.tab === currentTab) {

      button.classList.remove("btn-ghost");

      button.classList.add("btn-primary");

    }

    else {

      button.classList.remove("btn-primary");

      button.classList.add("btn-ghost");

    }

  });

}


// ==========================================
// INITIAL RENDER
// ==========================================

updateActiveTab();

renderJobs();