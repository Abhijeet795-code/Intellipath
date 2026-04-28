require('dotenv').config(); 
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

// --- Reusable AI Helper Function ---
// This function handles the repetitive task of calling the AI model and getting the text response.
const generateAiResponse = async (prompt) => {
    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        // We throw an error here so the calling function can handle it.
        throw new Error("Failed to get response from AI service.");
    }
};

// --- API Handlers ---

const handleChatbot = async (req, res) => {
  try {
    const userPrompt = req.body.prompt;
    if (!userPrompt) {
      return res.status(400).json({ message: "Prompt is required." });
    }
    // Use the helper function for the AI call
    const output = await generateAiResponse(userPrompt);
    res.json({ output });
  } catch (error) {
    res.status(500).json({ output: "Sorry, I couldn't connect to the AI service." });
  }
};

const handleSummarizer = async (req, res) => {
    try {
        const userText = req.body.text;
        if (!userText) {
            return res.status(400).json({ message: "Text to summarize is required." });
        }
        const prompt = `Summarize the following text concisely: \n\n${userText}`;
        const output = await generateAiResponse(prompt);
        res.json({ output });
    } catch (error) {
        res.status(500).json({ output: "Sorry, I couldn't summarize the text right now." });
    }
};

const handleQuestionGenerator = async (req, res) => {
    try {
        const userText = req.body.text;
        if (!userText) {
            return res.status(400).json({ message: "Text to generate questions from is required." });
        }
        const prompt = `Based on the following text, generate a list of 3-5 relevant questions to test understanding: \n\n${userText}`;
        const output = await generateAiResponse(prompt);
        res.json({ output });
    } catch (error) {
        res.status(500).json({ output: "Sorry, I couldn't generate questions right now." });
    }
};

const handleNotesGenerator = async (req, res) => {
    try {
        const userText = req.body.text;
        if (!userText) {
            return res.status(400).json({ message: "Text to generate notes from is required." });
        }
        const prompt = `Create structured, easy-to-read study notes from the following text. Use Markdown for formatting, including headings, bullet points, and bold text for key terms:\n\n${userText}`;
        const output = await generateAiResponse(prompt);
        res.json({ output });
    } catch (error) {
        res.status(500).json({ output: "Sorry, I couldn't generate notes right now." });
    }
};

const handleTimetable = async (req, res) => {
    try {
        const userPrompt = req.body.prompt;
        if (!userPrompt) {
            return res.status(400).json({ message: "Prompt is required." });
        }

        const systemPrompt = `You are a timetable generator. Based on the user's request, create a weekly schedule. The valid days are "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday". The valid time slots are "9-10 AM", "10-11 AM", "11-12 PM", "12-1 PM", "1-2 PM", "2-3 PM", "3-4 PM", "4-5 PM", "5-6 PM". Your response MUST be ONLY a valid JSON object. Do not include any text, explanations, or markdown formatting like \`\`\`json. The JSON structure should be: {"day": {"time-slot": "Activity"}}. Example: {"monday": {"9-10 AM": "Math Class"}, "wednesday": {"2-3 PM": "Study Physics"}}`;
        
        const fullPrompt = `${systemPrompt}\n\nUser Request: ${userPrompt}`;
        // This handler has custom logic, so we call the model directly.
        const result = await model.generateContent(fullPrompt);
        const response = await result.response;
        
        let textResponse = response.text();
        
        const startIndex = textResponse.indexOf('{');
        const endIndex = textResponse.lastIndexOf('}');
        
        if (startIndex === -1 || endIndex === -1) {
            throw new Error("AI did not return a valid JSON object.");
        }
        
        const jsonString = textResponse.substring(startIndex, endIndex + 1);
        
        JSON.parse(jsonString); 

        res.json({ output: jsonString });

    } catch (error) {
        console.error("Error processing timetable request:", error);
        res.status(500).json({ output: "Sorry, I couldn't generate the timetable due to an internal error." });
    }
};

const handleWellbeing = async (req, res) => {
    try {
        const data = req.body;
        const prompt = `Analyze the following student well-being check-in and provide supportive, actionable feedback in Markdown format. Address the key areas and provide 2-3 specific suggestions for improvement.\n\n- Stress Level (1-10): ${data.stressLevel}\n- Average Sleep: ${data.sleepHours} hours\n- Focus Level (1-10): ${data.focusLevel}\n- Social Connection (1-10): ${data.connectionLevel}\n- Took Breaks: ${data.breaksDaily}\n- Ate a Balanced Diet: ${data.balancedDiet}\n- Energy Levels: ${data.energyLevels}\n- Hobbies: ${data.hobbies}\n- Positive Thing this Week: ${data.positiveThing}\n- Looking Forward to: ${data.lookingForward}`;
        
        const output = await generateAiResponse(prompt);
        res.json({ output });

    } catch (error) {
        res.status(500).json({ output: "Sorry, I couldn't generate well-being advice." });
    }
};

const handleCareerGuidance = async (req, res) => {
    try {
        const data = req.body;
        const prompt = `Based on the following student profile, generate 3 personalized career path recommendations in Markdown format. For each recommendation, provide a brief description and explain why it's a good fit.\n\n- GPA/Percentage: ${data.gpa}\n- Favorite Subjects: ${data.favSubjects}\n- Skills: ${data.skills}\n- Interests: ${data.interests}\n- Passionate about solving problems related to: ${data.passionateProblems}\n- Ideal routine: ${data.idealRoutine}\n- Prefers: ${data.stabilityOrInnovation} and working with ${data.dataOrPeople}\n- Team Role: ${data.teamRole}\n- Proud Achievement: ${data.achievement}\n- Importance of Learning: ${data.continuousLearning}\n- Handles Pressure by: ${data.pressureHandling}\n- Preferred Environment: ${data.workEnvironment}\n- Desired World Impact: ${data.worldImpact}`;

        const output = await generateAiResponse(prompt);
        res.json({ output });

    } catch (error) {
        res.status(500).json({ output: "Sorry, I couldn't generate career guidance." });
    }
};

module.exports = {
  handleChatbot,
  handleSummarizer,
  handleQuestionGenerator,
  handleNotesGenerator,
  handleTimetable,
  handleWellbeing,
  handleCareerGuidance,
};