import { createContext, useContext } from "react";

const StatsContext = createContext();

export function useStats() {
  return useContext(StatsContext);
}

// Helper functions to track everything in localStorage

export function trackNoteUpload(subject) {
  const uploads = JSON.parse(localStorage.getItem("note_uploads") || "[]");
  uploads.push({ subject, date: new Date().toISOString() });
  localStorage.setItem("note_uploads", JSON.stringify(uploads));
  // increment count
  const count = parseInt(localStorage.getItem("notes_uploaded") || "0");
  localStorage.setItem("notes_uploaded", String(count + 1));
}

export function trackTimeSpent(page, seconds) {
  const times = JSON.parse(localStorage.getItem("time_spent") || "[]");
  times.push({ page, seconds, date: new Date().toISOString() });
  localStorage.setItem("time_spent", JSON.stringify(times));
}

export function trackPageVisit(page) {
  const visits = JSON.parse(localStorage.getItem("page_visits") || "[]");
  visits.push({ page, date: new Date().toISOString() });
  localStorage.setItem("page_visits", JSON.stringify(visits));
}

export function trackQuestionBankUpload(subject) {
  const banks = JSON.parse(localStorage.getItem("question_banks") || "[]");
  banks.push({ subject, date: new Date().toISOString() });
  localStorage.setItem("question_banks", JSON.stringify(banks));
}

export function trackAIAssistantMessage() {
  const count = parseInt(localStorage.getItem("ai_messages") || "0");
  localStorage.setItem("ai_messages", String(count + 1));
}

export function getAllStats() {
  const quizResults = JSON.parse(localStorage.getItem("quiz_results") || "[]");
  const noteUploads = JSON.parse(localStorage.getItem("note_uploads") || "[]");
  const timeLogs = JSON.parse(localStorage.getItem("time_spent") || "[]");
  const pageVisits = JSON.parse(localStorage.getItem("page_visits") || "[]");
  const questionBanks = JSON.parse(localStorage.getItem("question_banks") || "[]");
  const aiMessages = parseInt(localStorage.getItem("ai_messages") || "0");
  const subjects = JSON.parse(localStorage.getItem("my_subjects") || "[]");

  // Total time spent in seconds
  const totalTime = timeLogs.reduce((sum, t) => sum + t.seconds, 0);

  // Average accuracy
  const avgAccuracy = quizResults.length > 0
    ? Math.round(quizResults.reduce((s, r) => s + r.accuracy, 0) / quizResults.length)
    : 0;

  // Per subject accuracy
  const subjectMap = {};
  quizResults.forEach(r => {
    if (!subjectMap[r.subject]) subjectMap[r.subject] = [];
    subjectMap[r.subject].push(r.accuracy);
  });
  const subjectAccuracy = Object.entries(subjectMap).map(([sub, accs]) => ({
    subject: sub,
    accuracy: Math.round(accs.reduce((a, b) => a + b, 0) / accs.length),
    attempts: accs.length
  })).sort((a, b) => a.accuracy - b.accuracy);

  const weakSubject = subjectAccuracy[0]?.subject || "N/A";

  // Weekly quiz activity
  const weekly = [0, 0, 0, 0, 0, 0, 0];
  quizResults.forEach(r => {
    const day = new Date(r.date).getDay();
    weekly[day] += 1;
  });

  // Daily time spent (last 7 days)
  const dailyTime = [0, 0, 0, 0, 0, 0, 0];
  timeLogs.forEach(t => {
    const day = new Date(t.date).getDay();
    dailyTime[day] += Math.round(t.seconds / 60); // in minutes
  });

  // Completed subjects %
  const attempted = new Set(quizResults.map(r => r.subject)).size;
  const completed = subjects.length > 0
    ? Math.min(Math.round((attempted / subjects.length) * 100), 100)
    : 0;

  return {
    quizResults,
    noteUploads,
    timeLogs,
    pageVisits,
    questionBanks,
    aiMessages,
    subjects,
    totalTime,
    avgAccuracy,
    subjectAccuracy,
    weakSubject,
    weekly,
    dailyTime,
    completed,
    remaining: 100 - completed,
    totalQuizzes: quizResults.length,
    notesUploaded: noteUploads.length,
    questionBanksUploaded: questionBanks.length,
  };
}