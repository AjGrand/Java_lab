const MAX_ATTENDEES = 50;
const STORAGE_KEY = "intel-summit-attendance-v2";

const form = document.getElementById("checkInForm");
const attendeeNameInput = document.getElementById("attendeeName");
const teamSelect = document.getElementById("teamSelect");
const greeting = document.getElementById("greeting");
const attendeeCountEl = document.getElementById("attendeeCount");
const waterCountEl = document.getElementById("waterCount");
const zeroCountEl = document.getElementById("zeroCount");
const powerCountEl = document.getElementById("powerCount");
const progressBar = document.getElementById("progressBar");
const goalMessage = document.getElementById("goalMessage");
const attendeeList = document.getElementById("attendeeList");

let attendees = [];

function normalizeName(name) {
	return name.trim().replace(/\s+/g, " ").toLowerCase();
}

function teamLabel(team) {
	const labels = {
		water: "Team Water Wise",
		zero: "Team Net Zero",
		power: "Team Renewables",
	};
	return labels[team] || "Unknown Team";
}

function getTeamCounts() {
	return attendees.reduce(
		(counts, attendee) => {
			if (counts[attendee.team] !== undefined) {
				counts[attendee.team] += 1;
			}
			return counts;
		},
		{ water: 0, zero: 0, power: 0 }
	);
}

function getWinningTeam(teamCounts) {
	const entries = Object.entries(teamCounts);
	const maxCount = Math.max(...entries.map(([, count]) => count));
	if (maxCount === 0) return null;

	const winners = entries.filter(([, count]) => count === maxCount);
	if (winners.length !== 1) return null;
	return winners[0][0];
}

function clearWinningHighlights() {
	document.querySelectorAll(".team-card").forEach((card) => {
		card.classList.remove("winning-team");
	});
}

function highlightWinningTeam(team) {
	clearWinningHighlights();
	if (!team) return;
	const winningCard = document.querySelector(`.team-card.${team}`);
	if (winningCard) {
		winningCard.classList.add("winning-team");
	}
}

function showGreeting(message, type = "success") {
	greeting.textContent = message;
	greeting.className = "";
	greeting.style.display = "block";
	greeting.classList.add(`${type}-message`);
}

function renderAttendeeList() {
	attendeeList.innerHTML = "";

	if (attendees.length === 0) {
		const empty = document.createElement("li");
		empty.className = "attendee-empty";
		empty.textContent = "No attendees checked in yet.";
		attendeeList.appendChild(empty);
		return;
	}

	attendees.forEach((attendee, index) => {
		const li = document.createElement("li");
		li.className = "attendee-item";

		const left = document.createElement("span");
		left.className = "attendee-name";
		left.textContent = `${index + 1}. ${attendee.name}`;

		const right = document.createElement("span");
		right.className = "attendee-team";
		right.textContent = teamLabel(attendee.team);

		li.appendChild(left);
		li.appendChild(right);
		attendeeList.appendChild(li);
	});
}

function updateDashboard() {
	const total = attendees.length;
	const counts = getTeamCounts();

	attendeeCountEl.textContent = String(total);
	waterCountEl.textContent = String(counts.water);
	zeroCountEl.textContent = String(counts.zero);
	powerCountEl.textContent = String(counts.power);

	const progress = Math.min((total / MAX_ATTENDEES) * 100, 100);
	progressBar.style.width = `${progress}%`;

	if (total >= MAX_ATTENDEES) {
		const winningTeam = getWinningTeam(counts);
		if (winningTeam) {
			goalMessage.textContent = `🎉 Goal reached! ${teamLabel(winningTeam)} wins the attendance challenge.`;
			goalMessage.className = "goal-message visible";
			highlightWinningTeam(winningTeam);
		} else {
			goalMessage.textContent = "🎉 Goal reached! It's a tie between teams—great collaboration!";
			goalMessage.className = "goal-message visible";
			clearWinningHighlights();
		}
	} else {
		goalMessage.textContent = "";
		goalMessage.className = "goal-message";
		clearWinningHighlights();
	}

	renderAttendeeList();
}

function saveData() {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(attendees));
}

function loadData() {
	const raw = localStorage.getItem(STORAGE_KEY);
	if (!raw) return;

	try {
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return;

		attendees = parsed.filter(
			(attendee) =>
				attendee &&
				typeof attendee.name === "string" &&
				typeof attendee.team === "string" &&
				["water", "zero", "power"].includes(attendee.team)
		);
	} catch (error) {
		console.error("Could not parse saved attendance data:", error);
		attendees = [];
	}
}

function isValidName(name) {
	return /^[a-zA-Z][a-zA-Z\s'\-]{1,59}$/.test(name.trim());
}

function onCheckIn(event) {
	event.preventDefault();

	const rawName = attendeeNameInput.value;
	const name = rawName.trim().replace(/\s+/g, " ");
	const team = teamSelect.value;

	if (!isValidName(name)) {
		showGreeting(
			"Please enter a valid name using letters, spaces, apostrophes, or hyphens.",
			"error"
		);
		attendeeNameInput.focus();
		return;
	}

	if (!team) {
		showGreeting("Please select a team before check-in.", "error");
		teamSelect.focus();
		return;
	}

	if (attendees.length >= MAX_ATTENDEES) {
		showGreeting("Attendance goal already reached. No more check-ins allowed.", "warning");
		return;
	}

	const normalized = normalizeName(name);
	const isDuplicate = attendees.some(
		(attendee) => normalizeName(attendee.name) === normalized
	);

	if (isDuplicate) {
		showGreeting(`${name} is already checked in.`, "warning");
		attendeeNameInput.focus();
		attendeeNameInput.select();
		return;
	}

	attendees.push({ name, team });
	saveData();
	updateDashboard();

	showGreeting(`Welcome, ${name}! You are checked in with ${teamLabel(team)}.`, "success");
	form.reset();
	attendeeNameInput.focus();
}

form.addEventListener("submit", onCheckIn);

loadData();
updateDashboard();
