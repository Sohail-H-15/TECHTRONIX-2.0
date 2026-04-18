const activities = [
    {
        id: 1,
        title: "DataRush",
        time: "Day 1, 21/4/26 at 02:00 PM - 03:00 PM",
        description: "A high-intensity data analysis challenge where participants will be provided with structured datasets (MongoDB JSON format).",
        instructions: [
            "Total no. of datasets: 1",
            "Questions for dataset: 15",
            "Time given: 25 minutes",
            "Each team will receive a dataset link at the start of the round",
            "Participants must analyze the dataset and submit answers for all questions",
            "Each question allows only one attempt",
            "Answers must be submitted to the assigned volunteer",
            "Accuracy, speed, and attention to detail are crucial",
            "Any spelling mistakes or incorrect formatting may lead to deduction of points",
            "In case of technical issues, inform the volunteer immediately",
            "Late submissions will not be considered"
        ],
        rules: [
            "No switching tabs or using external help (AI tools, books, or phones)",
            "Any form of malpractice will lead to immediate disqualification",
            "Team members must work collaboratively but submit answers through one representative only",
            "Answers must be clear and properly formatted",
            "Judges decision will be final"
        ],
        judging: [
            "Points are awarded based on the number of correct answers",
            "Bonus points for fastest correct submissions",
            "Final ranking is based on accuracy + time taken",
            "In case of a tie, the fastest team wins"
        ]
    },
    {
        id: 2,
        title: "Breach Hunt",
        time: "Day 1, 21/4/26 at 03:30 PM - 05:00 PM",
        description: "An interactive cyber challenge where participants must navigate through a simulated attack scenario using clues.",
        instructions: [
            "Total no. of levels: 10",
            "Time given: 30 minutes",
            "Each team will receive a website link at the start of the round",
            "Participants must solve each level sequentially to unlock the next",
            "Multiple attempts are allowed for each level",
            "Answers must be entered correctly in the platform to proceed",
            "Clues may be hidden in images, videos, or webpage elements",
            "Participants must carefully analyze and interpret the given content",
            "Accuracy, observation, and logical thinking are crucial",
            "In case of technical issues, inform the volunteer immediately",
            "Late completions will not be considered"
        ],
        rules: [
            "No switching tabs or using external help (AI tools, books, or phones)",
            "Any form of malpractice will lead to immediate disqualification",
            "Teams must progress through levels independently",
            "Do not attempt to bypass the system or skip levels",
            "Maintain discipline during the activity",
            "Judges decision will be final"
        ],
        judging: [
            "Points are awarded based on the number of levels successfully completed",
            "Teams that complete all levels will be ranked based on time taken",
            "Partial completion will be evaluated based on the number of levels cleared",
            "Bonus points may be awarded for fastest full completion",
            "In case of a tie, the fastest team wins"
        ]
    },
    {
        id: 3,
        title: "Prompt Kraft",
        time: "Day 1, 21/4/26 at 05:00 PM - 07:00 PM",
        description: "A hands-on web development challenge where participants interpret and transform a design prompt into a functional webpage.",
        instructions: [
            "Each team will receive an initial design prompt at the start of the round",
            "The prompt will include theme, color guidelines, and basic requirements",
            "Teams must build a webpage/website based on the given prompt",
            "Participants are free to enhance the design creatively beyond the prompt",
            "Time given: 60-90 minutes (can be adjusted)",
            "Teams must submit their final output before the deadline",
            "Submissions can be in the form of a hosted link or local project demonstration",
            "Each team must ensure their project is working properly before submission",
            "In case of technical issues, inform the volunteer immediately",
            "Late submissions will not be considered"
        ],
        rules: [
            "Teams must work collaboratively within the given time",
            "Use of external resources (libraries, assets) is allowed unless specified otherwise",
            "Pre-built templates or complete pre-developed projects are not allowed",
            "The core design and implementation must be done during the round",
            "Plagiarism or copying from other teams will lead to disqualification",
            "Maintain proper discipline during the activity",
            "Judges decision will be final"
        ],
        judging: [
            "Evaluation will be done by judges based on the final product",
            "Marks awarded based on: Design and visual appeal, Creativity and originality, Functionality and structure, Responsiveness and usability, Interpretation of the prompt",
            "Final ranking will be based on total marks assigned by judges",
            "In case of a tie, teams with better design and functionality will be ranked higher"
        ]
    },
    {
        id: 4,
        title: "OutputArena",
        time: "Day 2, 22/4/26 at 12:00 PM - 01:00 PM",
        description: "A logic-driven challenge where participants manually trace code snippets and predict the exact final output.",
        instructions: [
            "Participants will be given a set of code snippets (6)",
            "Each snippet has a corresponding question asking for the exact output",
            "No code execution is allowed — answers must be traced out manually",
            "Answers must match the exact output",
            "Total time for completing all questions is 60 minutes",
            "Participants must submit answers before the deadline",
            "Any doubts must be clarified with the volunteer before submission"
        ],
        rules: [
            "No use of compilers, IDEs, or online code execution tools",
            "No external help (internet, AI tools, books, or other participants)",
            "Participants must rely solely on their own knowledge and reasoning",
            "Any form of malpractice leads to immediate disqualification",
            "Answers once submitted cannot be changed",
            "Judges decision will be final"
        ],
        judging: [
            "Points awarded for each correct output",
            "Strict evaluation — even minor mistakes (spaces, symbols, case) may result in zero points",
            "Bonus points for fastest accurate submissions",
            "Final ranking based on accuracy + speed",
            "In case of a tie, the fastest team wins"
        ]
    },
    {
        id: 5,
        title: "AlgoBid",
        time: "Day 2, 22/4/26 at 02:00 PM - 03:30 PM",
        description: "A strategic problem-solving challenge with an auction phase to bid on coding problems using starting points.",
        instructions: [
            "Each team starts with a fixed number of bidding points (1000 points)",
            "All teams will first receive the same easy-level problem",
            "After this, teams enter the auction phase to unlock medium and hard problems",
            "Higher bids increase the chances of securing preferred problems",
            "Once problems are assigned, no changes are allowed",
            "Total time to solve the problems is 60 minutes",
            "Solutions must be submitted before the time limit"
        ],
        rules: [
            "No external help (internet, AI tools, books, or other teams)",
            "Teams must adhere strictly to bidding limits",
            "Bids once placed cannot be withdrawn",
            "Any form of malpractice leads to disqualification",
            "Teams must solve all allotted problems within time",
            "Code must be original and written during the event",
            "Judges decision will be final"
        ],
        judging: [
            "Points awarded based on difficulty: Easy (Base), Medium (Moderate), Hard (High points)",
            "Bonus for: Efficient algorithms, Optimized code, Early submissions",
            "Penalties for: Incorrect outputs, Runtime errors, Time limit exceeded",
            "Final ranking is based on total score + time efficiency",
            "In case of a tie, the team with fastest correct submissions wins"
        ]
    },
    {
        id: 6,
        title: "The Founder's Stage",
        time: "Day 2, 22/4/26 at 05:00 PM - 06:00 PM",
        description: "The final round where teams prepare and pitch their innovative ideas or products to a panel of judges.",
        instructions: [
            "Total time: 60 minutes (Preparation + Presentation)",
            "Preparation time: 40 minutes",
            "Presentation time: 5-7 minutes per team",
            "Q&A session: 2-3 minutes per team",
            "Teams must prepare a PPT for their pitch",
            "Teams should clearly define the problem, solution, and target audience",
            "Use of visuals, prototypes, or demos is encouraged",
            "Ensure clarity, creativity, and feasibility in your idea",
            "Any technical issues must be reported immediately"
        ],
        rules: [
            "All team members must participate in the presentation",
            "Time limits must be strictly followed",
            "Any plagiarism or copied ideas will lead to disqualification",
            "Judges decisions will be final"
        ],
        judging: [
            "Innovation and originality of the idea",
            "Clarity of problem statement and solution",
            "Feasibility and real-world applicability",
            "Presentation and communication skills",
            "Creativity and uniqueness",
            "Ability to answer judges questions",
            "Overall impact and scalability"
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('activities-grid');
    const modal = document.getElementById('details-modal');
    const closeBtn = document.querySelector('.close-btn');

    // DOM elements for modal content
    const mTitle = document.getElementById('modal-title');
    const mMeta = document.getElementById('modal-meta');
    const mDesc = document.getElementById('modal-desc');
    const mInstructions = document.getElementById('modal-instructions');
    const mRules = document.getElementById('modal-rules');
    const mJudging = document.getElementById('modal-judging');

    // Render cards
    activities.forEach(act => {
        const card = document.createElement('div');
        card.className = 'card glass-panel';
        
        card.innerHTML = `
            <div class="card-glow"></div>
            <div class="card-header">
                <h2>${act.title}</h2>
                <span class="badge">Activity ${act.id}</span>
            </div>
            <div class="card-meta">
                <i class="icon-clock"></i> ${act.time}
            </div>
            <p class="card-desc">${act.description}</p>
            <button class="btn-primary" data-id="${act.id}">View Protocol</button>
        `;

        grid.appendChild(card);
    });

    // Populate List
    function populateList(element, items) {
        element.innerHTML = items.map(item => `<li><span class="list-marker">></span> ${item}</li>`).join('');
    }

    // Open Modal
    grid.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const id = parseInt(e.target.getAttribute('data-id'));
            const act = activities.find(a => a.id === id);
            if (act) {
                mTitle.textContent = act.title;
                mMeta.textContent = act.time;
                mDesc.textContent = act.description;
                populateList(mInstructions, act.instructions);
                populateList(mRules, act.rules);
                populateList(mJudging, act.judging);
                
                modal.classList.add('show');
                document.body.style.overflow = 'hidden'; // prevent scrolling behind modal
            }
        }
    });

    // Close Modal
    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
    });
});
