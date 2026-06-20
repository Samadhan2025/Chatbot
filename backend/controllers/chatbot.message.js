// for creating api for chatbot message
import User from '../models/user.model.js';
import Bot from '../models/bot.model.js';

export const message = async (req, res) => {
  try {
    const text = req.body.text;
    if (!text.trim()) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const user = await User.create({
      sender: 'user',
      text: text,
    });

    //data for training the bot

    const botResponses = {
      hello: 'Hi there! How can I help you today?',
      hi: 'Hello! What can I do for you?',
      hey: 'Hey! Need some help with coding or interviews?',
      'how are you':
        "I'm just a chatbot app, but I'm doing great! How are you?",
      'who are you':
        'I am BotSpoof, your AI-powered full-stack learning assistant.',
      'what is your name': 'My name is BotSpoof!',

      'what is java':
        'Java is a versatile, class-based, object-oriented programming language designed to have as few implementation dependencies as possible.',
      'what is c++':
        'C++ is a powerful, high-performance general-purpose programming language developed by Bjarne Stroustrup as an extension of the C language.',
      'what is python':
        'Python is an interpreted, high-level, general-purpose programming language known for its emphasis on code readability and clean syntax.',
      'what is javascript':
        'JavaScript (JS) is a lightweight, interpreted programming language with first-class functions, most famously known as the scripting language for Web pages.',
      'what is mern stack':
        'MERN Stack stands for MongoDB, Express.js, React.js, and Node.js—a powerful combination used to build full-stack web applications entirely in JavaScript.',
      'what is react':
        'React is an open-source front-end JavaScript library developed by Meta for building user interfaces based on UI components.',
      'what is node js':
        'Node.js is an open-source, cross-platform JavaScript runtime environment that executes JavaScript code outside a web browser, typically used for backends.',

      'what is differentiation':
        'Differentiation is the mathematical process of finding the rate of change of a function with respect to a variable.',
      'tell me an interview question': 'Tell me about yourself.',
      'common hr question': 'Why should we hire you?',
      'what is strength and weakness':
        'Strength is your positive trait; weakness is what you are actively improving upon.',
      'what is teamwork':
        'Teamwork is working together effectively to achieve a common goal.',
      'what is leadership':
        'Leadership is guiding and motivating a team towards successful execution.',
      'what is communication skill':
        'The ability to convey ideas clearly, active listening, and expressing thoughts effectively.',
      'what is problem solving':
        'The ability to analyze a complex problem objectively and find effective, logical solutions.',
      'what is critical thinking':
        'Critical thinking is analyzing facts logically to form an unbiased judgment.',
      'what is time management':
        'The ability to use your hours efficiently to complete critical tasks first.',
      'what is coding interview':
        'A technical interview that tests your problem-solving, algorithmic thinking, and computer science fundamentals.',
      'what is behavioral interview':
        'Behavioral interviews assess how you handled past workplace situations to gauge your future behavior.',
      'how to introduce yourself':
        'Start with your name, educational background, your tech stack/skills, and talk about your key projects.',
      'what is resume':
        'A resume is a formal document that provides a structured summary of your education, experiences, and professional skills.',
      'what is cover letter':
        'A cover letter is a personalized document sent alongside a resume to outline why you are the perfect fit for a specific role.',
      'what is aptitude test':
        'An aptitude test measures logical reasoning, quantitative data analysis, and technical problem-solving ability.',
      'what is technical round':
        'A rigorous round that tests your subject matter knowledge, coding skills, and domain architecture awareness.',
      'what is hr round':
        'An interview round focused on checking your personality, communication style, cultural fit, and background alignment.',
      'how to crack interview':
        'Prepare core subjects well, practice mock interviews, stay confident, and research the company beforehand.',
      'what is group discussion':
        'A formal evaluation technique used to check communication, active listening, knowledge sharing, and collaborative teamwork.',

      'tell me a joke':
        "Why do programmers wear glasses? Because they can't C#!",
      'what is 2 + 2': '4',
    };

    const normalizedText = text.toLowerCase().trim();

    const botReply = botResponses[normalizedText] || "Sorry, I don't understand that. Can you try asking something else?";

    const bot = await Bot.create({ text: botReply });  

    return res.status(200).json({ userMessage: user.text, botMessage: bot.text });

  } catch (error) {
    console.log('error in chatbot message controller', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
