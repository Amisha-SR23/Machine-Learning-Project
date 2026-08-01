from flask import Flask, request, jsonify
from flask_cors import CORS
from groq import Groq
import PyPDF2
import json

app = Flask(__name__)
CORS(app)

client = Groq(api_key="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")

@app.route("/")
def home():
    return {"message": "EduGenie AI Backend Running"}


@app.route("/upload-notes", methods=["POST"])
def upload_notes():
    try:
        file = request.files.get("file")
        if not file:
            return jsonify({"error": "No file uploaded"}), 400
        extracted_text = ""
        if file.filename.endswith(".pdf"):
            pdf_reader = PyPDF2.PdfReader(file)
            for page in pdf_reader.pages:
                text = page.extract_text()
                if text:
                    extracted_text += text
        else:
            extracted_text = file.read().decode("utf-8", errors="ignore")
        if len(extracted_text.strip()) < 50:
            return jsonify({"summary": "Uploaded file has very little readable text."})
        extracted_text = extracted_text[:3000]
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": f"""You are an expert study assistant helping students prepare for exams.
Analyze the following notes and create last-minute exam notes by:
- Identifying the most important topics, theories, and formulas
- Removing all unnecessary filler content
- Highlighting key definitions and concepts a student MUST know
- Listing any important formulas or equations separately

Format:
📌 Key Topics:
- [topic]

📐 Formulas/Equations (if any):
- [formula]

⚡ Must-Know Concepts:
- [concept]

Notes:
{extracted_text}"""}],
            max_tokens=800
        )
        return jsonify({"filename": file.filename, "summary": response.choices[0].message.content})
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"summary": f"Error generating summary: {str(e)}"})


@app.route("/generate-notes", methods=["POST"])
def generate_notes():
    try:
        subject = request.json.get("subject")
        module = request.json.get("module", None)
        if module:
            prompt = f"""You are a topper student writing complete exam notes for Module {module} of {subject} for 4th semester engineering.
Write COMPLETE, DETAILED notes like a topper would — not just topic names.
Include:
- Full explanations of every concept
- All definitions with examples
- Every formula with explanation of variables
- Step-by-step algorithms or methods
- Solved example problems where applicable

Format:
━━━━━━━━━━━━━━━━━━━━━━━━
📘 MODULE {module}: [Module Name]
━━━━━━━━━━━━━━━━━━━━━━━━
[Full detailed notes here]"""
        else:
            prompt = f"""List exactly 5 modules for {subject} for 4th semester engineering as per standard university syllabus.
Format strictly:
MODULE 1: [name]
MODULE 2: [name]
MODULE 3: [name]
MODULE 4: [name]
MODULE 5: [name]"""
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=3000
        )
        return jsonify({"notes": response.choices[0].message.content})
    except Exception as e:
        return jsonify({"notes": f"Error: {str(e)}"})


@app.route("/generate-exam-questions", methods=["POST"])
def generate_exam_questions():
    try:
        subject = request.json.get("subject")
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": f"""Generate sure-shot exam questions for {subject} most likely to appear in university exams.

Format:
⭐ 3 MARK QUESTIONS:
1. [question]
2. [question]
3. [question]

⭐⭐ 5 MARK QUESTIONS:
1. [question]
2. [question]
3. [question]

⭐⭐⭐ 14 MARK QUESTIONS:
1. [question]
2. [question]
3. [question]"""}],
            max_tokens=1000
        )
        return jsonify({"questions": response.choices[0].message.content})
    except Exception as e:
        return jsonify({"questions": f"Error: {str(e)}"})


@app.route("/generate-quiz-json", methods=["POST"])
def generate_quiz_json():
    try:
        subject = request.json.get("subject")
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": f"""Generate 10 MCQ quiz questions for {subject} for 4th semester engineering exam.
Return ONLY a valid JSON array, no extra text, no markdown:
[
  {{
    "question": "question text",
    "options": ["a) option1", "b) option2", "c) option3", "d) option4"],
    "answer": "a) option1"
  }}
]"""}],
            max_tokens=2000
        )
        text = response.choices[0].message.content.strip()
        text = text.replace("```json", "").replace("```", "").strip()
        questions = json.loads(text)
        return jsonify({"questions": questions})
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"questions": [], "error": str(e)})


@app.route("/generate-quiz-custom", methods=["POST"])
def generate_quiz_custom():
    try:
        subject = request.json.get("subject")
        difficulty = request.json.get("difficulty", "medium")
        num_questions = request.json.get("num_questions", 10)
        quiz_type = request.json.get("quiz_type", "mixed")
        type_instructions = {
            "mixed": "Mix of all topics — concepts, formulas, applications",
            "exam_focused": "Only the most frequently asked exam questions, sure-shot topics",
            "concept": "Theory and concept based questions only",
            "formula": "Formula, calculation and derivation based questions only"
        }
        difficulty_instructions = {
            "easy": "Basic level — definitions, simple concepts, direct questions",
            "medium": "University exam level — application based, moderate complexity",
            "hard": "Advanced level — complex problems, edge cases, deep understanding required"
        }
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": f"""Generate exactly {num_questions} MCQ quiz questions for {subject}.

Difficulty: {difficulty_instructions[difficulty]}
Type: {type_instructions[quiz_type]}

Return ONLY a valid JSON array, no extra text, no markdown:
[
  {{
    "question": "question text",
    "options": ["a) option1", "b) option2", "c) option3", "d) option4"],
    "answer": "a) option1",
    "explanation": "brief explanation of why this is correct"
  }}
]"""}],
            max_tokens=3000
        )
        text = response.choices[0].message.content.strip()
        text = text.replace("```json", "").replace("```", "").strip()
        questions = json.loads(text)
        return jsonify({"questions": questions})
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"questions": [], "error": str(e)})


@app.route("/upload-class-notes", methods=["POST"])
def upload_class_notes():
    try:
        file = request.files.get("file")
        subject = request.form.get("subject")
        ai_notes = request.form.get("ai_notes", "")
        if not file:
            return jsonify({"error": "No file uploaded"}), 400
        extracted_text = ""
        if file.filename.endswith(".pdf"):
            pdf_reader = PyPDF2.PdfReader(file)
            for page in pdf_reader.pages:
                text = page.extract_text()
                if text:
                    extracted_text += text
        else:
            extracted_text = file.read().decode("utf-8", errors="ignore")
        extracted_text = extracted_text[:3000]
        prompt = f"""You are a smart study assistant for {subject}.
A student has uploaded their college class notes.
Your job:
1. Read the college notes carefully
2. Correct or update the AI notes based on what the professor actually taught
3. Add any extra topics, methods, or examples from the college notes that are missing
4. Keep the same module-wise format
5. Mark updated/corrected points with ✏️ and new additions with ➕

College Class Notes:
{extracted_text}

{"Existing AI Notes to correct: " + ai_notes if ai_notes else "No existing AI notes — generate fresh module-wise notes from these class notes."}"""
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=2000
        )
        return jsonify({"summary": response.choices[0].message.content})
    except Exception as e:
        return jsonify({"summary": f"Error: {str(e)}"})


@app.route("/ai-recommend", methods=["POST"])
def ai_recommend():
    try:
        subject = request.json.get("subject")
        accuracy = request.json.get("accuracy")
        time_spent = request.json.get("time_spent")
        wrong_questions = request.json.get("wrong_questions", [])
        if accuracy < 40:
            mode = "in-depth study"
            instruction = "The student is struggling badly. Give a complete beginner-friendly explanation with examples, step-by-step breakdowns, and analogies. Be very detailed."
        elif accuracy < 70:
            mode = "brush up"
            instruction = "The student knows the basics but needs reinforcement. Focus on clearing misconceptions, key formulas, and common exam mistakes."
        else:
            mode = "quick revision"
            instruction = "The student is strong. Give a quick revision checklist, tricky edge cases, and advanced exam tips."
        wrong_text = "\n".join(wrong_questions) if wrong_questions else "No specific wrong answers recorded."
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": f"""You are an expert AI tutor for {subject}.

Student Performance:
- Accuracy: {accuracy}%
- Time Spent: {time_spent} seconds
- Mode: {mode}
- Wrong Questions: {wrong_text}

{instruction}

Give personalized study recommendations:
1. What to focus on based on wrong answers
2. Key concepts to revise
3. Study tips specific to their level
4. Practice questions targeting weak areas"""}],
            max_tokens=1000
        )
        return jsonify({"recommendation": response.choices[0].message.content})
    except Exception as e:
        return jsonify({"recommendation": f"Error: {str(e)}"})


@app.route("/ml-predict", methods=["POST"])
def ml_predict():
    try:
        quiz_results = request.json.get("quiz_results", [])
        if len(quiz_results) < 1:
            return jsonify({"error": "Not enough data"})
        predictions = []
        for r in quiz_results:
            accuracy = r["accuracy"]
            if accuracy < 40:
                level = "needs_deep_study"
                label = "🔴 Needs Deep Study"
            elif accuracy < 70:
                level = "brush_up"
                label = "🟡 Brush Up Needed"
            else:
                level = "strong"
                label = "🟢 Strong"
            predictions.append({"subject": r["subject"], "accuracy": accuracy, "level": level, "label": label})
        predictions.sort(key=lambda x: x["accuracy"])
        weak_subject = predictions[0]["subject"] if predictions else "N/A"
        return jsonify({"predictions": predictions, "weak_subject": weak_subject, "recommend_next": weak_subject})
    except Exception as e:
        return jsonify({"error": str(e)})


@app.route("/ai-assistant", methods=["POST"])
def ai_assistant():
    try:
        messages = request.json.get("messages", [])
        formatted = [{"role": "user", "content": "You are EduGenie, an expert AI tutor for 4th semester engineering students. Help with concepts, formulas, algorithms, problem solving. Be clear, concise and exam-focused."}]
        formatted += [{"role": m["role"], "content": m["content"]} for m in messages]
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=formatted,
            max_tokens=1000
        )
        return jsonify({"reply": response.choices[0].message.content})
    except Exception as e:
        return jsonify({"reply": f"Error: {str(e)}"})

@app.route("/upload-question-bank", methods=["POST"])
def upload_question_bank():
    try:
        file = request.files.get("file")
        subject = request.form.get("subject", "")
        if not file:
            return jsonify({"error": "No file uploaded"}), 400

        extracted_text = ""
        if file.filename.endswith(".pdf"):
            pdf_reader = PyPDF2.PdfReader(file)
            for page in pdf_reader.pages:
                text = page.extract_text()
                if text:
                    extracted_text += text
        else:
            extracted_text = file.read().decode("utf-8", errors="ignore")

        extracted_text = extracted_text[:4000]

        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": f"""You are an expert professor for {subject}.

A student has uploaded their college question bank. Answer EVERY question properly.

For each question:
- Give complete, exam-ready answer
- For math/algorithm questions: show step-by-step solution with formulas
- For theory questions: give structured answer with definitions, explanations and examples
- For 3 mark questions: 3-4 lines
- For 5 mark questions: detailed paragraph
- For 14 mark questions: full detailed answer with all sub-points

Return ONLY a valid JSON array:
[
  {{
    "question": "exact question text",
    "answer": "complete answer here"
  }}
]

Question Bank:
{extracted_text}"""}],
            max_tokens=3000
        )

        text = response.choices[0].message.content.strip()
        text = text.replace("```json", "").replace("```", "").strip()

        try:
            answers = json.loads(text)
            return jsonify({"answers": answers, "raw": ""})
        except:
            return jsonify({"answers": [], "raw": text})

    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"answers": [], "raw": f"Error: {str(e)}"})

if __name__ == "__main__":
    app.run(debug=True)