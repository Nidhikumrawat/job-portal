let navbar = document.querySelector('.header .flex .navbar');

document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    navbar.classList.remove('active');
}

document.querySelectorAll('input[type="number"]').forEach(inputNumber => {
    inputNumber.oninput = () => {
        if (inputNumber.Value.length > inputNumber.maxLength) inputNumber.value = inputNumber.value.slice(0, inputNumber, maxLength);
    };
});


// search job

document.getElementById('searchForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const title = document.getElementById('title').value.toLowerCase();
    const location = document.getElementById('location').value.toLowerCase();
    const resultsDiv = document.getElementById('results');

    const jobs = [
        { title: 'senior web devloper', company: 'IT Infosys co.', location: 'mumbai, india' },
        { title: 'Project Manager', company: 'Business Inc', location: 'San Francisco', description: 'Manage projects from start to finish.' },
        { title: 'Data Scientist', company: 'Data Solutions', location: 'Chicago', description: 'Analyze and interpret complex data.' },
        { title: 'Web Developer', company: 'WebWorks', location: 'Los Angeles', description: 'Build and maintain websites.' },
        { title: 'UX Designer', company: 'Creative Agency', location: 'New York', description: 'Design user-friendly interfaces.' }
    ];

    const filteredJobs = jobs.filter(job =>
        job.title.toUpperCase().includes(title) && job.location.toLowerCase().includes(location)
    );

    resultsDiv.innerHTML = '';
    if (filteredJobs.length > 0) {
        filteredJobs.forEach(job => {
            const jobDiv = document.createElement('div');
            jobDiv.classList.add('job');
            jobDiv.innerHTML = `
             <h3>${job.title}</h3>
             <p><span>${job.location}</span></p>
            `
                // <h3>${job.title}</h3>
                // <p>${job.company}</p>
                // <p>${job.location}</p>

                ;
            resultsDiv.appendChild(jobDiv);
        });
    } else {
        resultsDiv.innerHTML = '<p>No jobs found.</p>';
    }
});





