const jobsContainer = document.getElementById("jobs-container");

const totalCount = document.getElementById("total-count");
const interviewCount = document.getElementById("interview-count");
const rejectedCount = document.getElementById("rejected-count");

const jobsCount = document.getElementById("jobs-count");



const tabButtons = document.querySelectorAll(".tab-btn");


let currentTab = "all";

function renderJobs() {

  let filteredJobs = [];

  // All jobs
  if (currentTab === "all") {

    filteredJobs = jobs;
    body(filteredJobs)

  }

  // Interview jobs
  else if (currentTab === "interview") {

    filteredJobs = jobs.filter(
      job => job.status === "interview"
    );
    body(filteredJobs)
    console.log(filteredJobs)

  }

  // Rejected jobs
  else if (currentTab === "rejected") {

    filteredJobs = jobs.filter(
      job => job.status === "rejected"
    );
    body(filteredJobs)

  }

  // Empty state

  if (filteredJobs.length === 0) {

    jobsContainer.innerHTML = `

      <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-10 text-center">
  
          <div class="mb-4">
            <img src="./assets/jobs.png" alt="" class="w-20 h-20 mx-auto object-contain">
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




  updateCounts();

}

function body(jobs){jobsContainer.innerHTML=""
    jobs.forEach(job => {

    const card = document.createElement("div");

    card.className = `bg-white rounded-xl p-5 shadow-sm border border-slate-200 relative`;
    
    card.innerHTML = `

      <!-- Card Header -->

      <div class="flex items-start justify-between">

        <div>

          <h3 class="text-xl font-bold text-slate-800">
            ${job.companyName}
          </h3>

          <p class="text-slate-500 font-semibold mt-1">
            ${job.position}
          </p>

          <!-- DELETE BUTTON -->
          <button onclick="deleteJob(${job.id})" class="absolute top-5 right-5 w-8 h-8 rounded-full border 
           border-slate-200 flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-200 transition" title="Delete Job">
            <i class="fa-regular fa-trash-can text-xs"></i>
          </button>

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
      
      <div class="mt-4">
      
        <span class="inline-flex items-center bg-blue-100 text-blue-900 px-4 py-2 rounded-lg text-lg font-medium">
          NOT APPLIED
        </span>
      
      </div>

      <!-- Description -->

      <p class="text-sm text-slate-500 leading-6 mt-4">
        ${job.description}
      </p>


      <!-- Buttons -->

      <div class="sm:flex-row gap-3 mt-2">

        <button class="btn btn-success btn-outline flex-1" onclick="changeStatus(${job.id}, 'interview')">
          Interview
        </button>

        <button class="btn btn-error btn-outline flex-1" onclick="changeStatus(${job.id}, 'rejected')">
          Rejected
        </button>

      </div>

    `;


    jobsContainer.appendChild(card);

  });
}


function changeStatus(jobId, newStatus) {

  const job = jobs.find(job => job.id === jobId);

  if (!job) {
    return;
  }

  // Change status

  job.status = newStatus;


  // if (
  //   currentTab === "interview" &&
  //   newStatus === "rejected"
  // ) {

  //   currentTab = "rejected";
h
  // }


  // if (
  //   currentTab === "rejected" &&
  //   newStatus === "interview"
  // ) {

  //   currentTab = "interview";

  // }


  updateActiveTab();

  renderJobs();

}


function deleteJob(jobId) {

  const index = jobs.findIndex(job => job.id === jobId);

  if (index === -1) {
    return;
  }

  const confirmDelete = confirm("Are you sure you want to delete this job?");

  if (!confirmDelete) {
    return;
  }

  jobs.splice(index, 1);

  renderJobs();

}


function updateCounts() {

  const totalJobs = jobs.length;

  const interviewJobs = jobs.filter(
    job => job.status === "interview")
  .length;

  const rejectedJobs = jobs.filter(
    job => job.status === "rejected"
  ).length;

  totalCount.innerText = totalJobs;

  interviewCount.innerText = interviewJobs;

  rejectedCount.innerText = rejectedJobs;


  if (currentTab === "all") {jobsCount.innerText = totalJobs;}

  else if (currentTab === "interview") {jobsCount.innerText = interviewJobs;}

  else if (currentTab === "rejected") {jobsCount.innerText = rejectedJobs;}

}

tabButtons.forEach(button => {

  button.addEventListener("click", () => {

    currentTab = button.dataset.tab;

    updateActiveTab();

    renderJobs();

  });

});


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

updateActiveTab();

renderJobs();