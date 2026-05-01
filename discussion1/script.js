/**
 * Discussion Portal Logic
 * Handles persistence via LocalStorage, real-time search, 
 * voting systems, and question resolution.
 */

// 1. Initial State: Load data from LocalStorage immediately
let questions = JSON.parse(localStorage.getItem('portal_data')) || [];

// UI Selectors
const leftPaneList = document.getElementById('question-list');
const rightPaneContainer = document.getElementById('right-pane');
const searchInput = document.getElementById('search-box');
const newQuestionBtn = document.getElementById('new-question-btn');

/**
 * Syncs the current 'questions' array to LocalStorage
 */
function syncStorage() {
    localStorage.setItem('portal_data', JSON.stringify(questions));
}

/**
 * User Story 1 & 8: Display the default "New Question" form
 */
function showNewQuestionForm() {
    rightPaneContainer.innerHTML = `
        <h1>Welcome to Discussion Portal</h1>
        <p>Enter a subject and question to get started</p>
        <form id="question-form">
            <input type="text" id="subject" placeholder="Subject" required>
            <textarea id="question" placeholder="Question" rows="8" required></textarea>
            <div style="text-align: right;">
                <button type="submit" class="submit-btn">Submit</button>
            </div>
        </form>
    `;

    // Handle Form Submission (User Story 2)
    document.getElementById('question-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newQ = {
            id: Date.now(),
            title: document.getElementById('subject').value,
            text: document.getElementById('question').value,
            responses: [],
            votes: 0
        };
        questions.push(newQ);
        syncStorage();
        renderLeftPane();
        e.target.reset();
    });
}

/**
 * User Story 2, 6, & 7: Render questions in the left pane
 */
function renderLeftPane(searchTerm = '') {
    leftPaneList.innerHTML = '';

    // Filter by search (User Story 6) and Sort by Votes (User Story 7)
    const filtered = questions
        .filter(q => q.title.toLowerCase().includes(searchTerm.toLowerCase()))
        .sort((a, b) => b.votes - a.votes);

    if (filtered.length === 0) {
        leftPaneList.innerHTML = `<div class="q-item">No records found</div>`;
        return;
    }

    filtered.forEach(q => {
        const item = document.createElement('div');
        item.className = 'q-item';
        item.innerHTML = `
            <span class="vote-badge">${q.votes} pts</span>
            <h3>${q.title}</h3>
            <p>${q.text.substring(0, 50)}...</p>
        `;
        item.onclick = () => showQuestionDetails(q.id);
        leftPaneList.appendChild(item);
    });
}

/**
 * User Story 3, 4, & 5: Show Question details and Responses
 */
function showQuestionDetails(id) {
    const q = questions.find(item => item.id === id);
    if (!q) return;

    rightPaneContainer.innerHTML = `
        <div class="detail-container">
            <section class="question-segment">
                <h3>Question</h3>
                <div class="content-box">
                    <h2>${q.title}</h2>
                    <p>${q.text}</p>
                    <div class="actions">
                        <button class="vote-btn" onclick="voteQuestion(${q.id}, 1)">↑</button>
                        <button class="vote-btn" onclick="voteQuestion(${q.id}, -1)">↓</button>
                        <button class="resolve-btn" onclick="resolveQuestion(${q.id})">Resolve</button>
                    </div>
                </div>
            </section>

            <section class="response-segment">
                <h3>Responses</h3>
                <div id="previous-answers">
                    ${q.responses.sort((a,b) => b.votes - a.votes).map(r => `
                        <div class="content-box">
                            <strong>${r.name}</strong>
                            <p>${r.comment}</p>
                            <div class="actions">
                                <span>Votes: ${r.votes}</span>
                                <button class="vote-btn" onclick="voteResponse(${q.id}, ${r.id}, 1)">↑</button>
                                <button class="vote-btn" onclick="voteResponse(${q.id}, ${r.id}, -1)">↓</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>

            <section class="add-response-segment">
                <h3>Add Response</h3>
                <form onsubmit="submitResponse(event, ${q.id})">
                    <input type="text" id="resp-name" placeholder="Enter Name" required>
                    <textarea id="resp-comment" placeholder="Enter Comment" required></textarea>
                    <button type="submit" class="submit-btn">Submit</button>
                </form>
            </section>
        </div>
    `;
}

/**
 * Actions: Vote, Response, and Resolve
 */

window.voteQuestion = (id, val) => {
    const q = questions.find(item => item.id === id);
    q.votes += val;
    syncStorage();
    renderLeftPane();
    showQuestionDetails(id);
};

window.voteResponse = (qId, rId, val) => {
    const q = questions.find(item => item.id === qId);
    const r = q.responses.find(item => item.id === rId);
    r.votes += val;
    syncStorage();
    showQuestionDetails(qId);
};

window.submitResponse = (e, qId) => {
    e.preventDefault();
    const q = questions.find(item => item.id === qId);
    const name = document.getElementById('resp-name').value;
    const comment = document.getElementById('resp-comment').value;
    
    q.responses.push({ id: Date.now(), name, comment, votes: 0 });
    syncStorage();
    showQuestionDetails(qId);
};

window.resolveQuestion = (id) => {
    questions = questions.filter(q => q.id !== id);
    syncStorage();
    renderLeftPane();
    showNewQuestionForm();
};

// Search Listener
searchInput.addEventListener('input', (e) => renderLeftPane(e.target.value));

// Reset to Home
newQuestionBtn.addEventListener('click', showNewQuestionForm);

// Initialization
renderLeftPane();
showNewQuestionForm();