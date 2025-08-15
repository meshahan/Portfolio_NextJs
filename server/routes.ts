import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { z } from "zod";
import Anthropic from '@anthropic-ai/sdk';

/*
The newest Anthropic model is "claude-sonnet-4-20250514", not "claude-3-7-sonnet-20250219", "claude-3-5-sonnet-20241022" nor "claude-3-sonnet-20240229". 
If the user doesn't specify a model, always prefer using "claude-sonnet-4-20250514" as it is the latest model.
*/
const DEFAULT_MODEL_STR = "claude-sonnet-4-20250514";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Resume data for chatbot context
const resumeData = {
  personalInfo: {
    name: "Shahan Nafees",
    title: "Senior Project Engineering Leader",
    experience: "20+ Years",
    gccExperience: "15+ Years",
    location: "Gulf Region | Pakistan",
    email: "meshahan@gmail.com",
    phone: "+923002122961",
    nationality: "Pakistani",
    education: "B.E (Mechanical Engineering) - NEDUET-Karachi, Pakistan (1999-2003)"
  },
  expertise: [
    "EPC Construction and O&M Projects for Oil & Gas Industries",
    "Project Management across all phases (Design, Engineering, Estimation, Planning, Cost Control)",
    "Civil, Mechanical, Electrical, and Instrumentation works",
    "Petroleum plants, desalination facilities, and infrastructure development",
    "NDT UT Level II, ISO 9001-2008, Primavera P6, AutoCAD certifications"
  ],
  majorProjects: [
    "Saudi Aramco JEC Infrastructure Project - Jizan (2021-2022)",
    "Acciona Agua GRP Piping Construction - Shuqaiq (2021)",
    "MGS-2 Pipeline Project - East and West Saudi Arabia (2017-2020)",
    "Kindasa Water 32,000M³/day Plant Expansion - Jeddah (2014-2017)",
    "Engro Polymer HPO Piping Project - Karachi (2024)"
  ],
  skills: {
    technical: ["Project Management (95%)", "AutoCAD/Design (90%)", "Primavera P6 (88%)", "Cost Control (92%)"],
    software: ["AutoCAD", "SolidWorks", "Tekla Structure", "Primavera P6", "MS Project", "SAP ERP"],
    standards: ["AWS", "ASME", "API", "ASTM", "ISO 9001-2008", "NDT UT Level II"]
  },
  accomplishments: [
    "Construction/Installation of 56\" Gas Pipeline up to 800Kms",
    "Design, Construction and Installation of 32000m3/day Desalination Plant Expansion",
    "Construction and Installation of 500mm Diameter GRP Pipeline up to 32 Kms",
    "Successfully accomplished ASME Certification for Pressure Vessels, Pressure Piping and Power Boilers"
  ]
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(contactData);
      res.json({ success: true, message: "Message sent successfully!" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Invalid form data",
          errors: error.errors,
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Failed to send message. Please try again later.",
        });
      }
    }
  });

  // Get all contacts (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to retrieve contacts",
      });
    }
  });

  // Chatbot API endpoint
  app.post("/api/chatbot", async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message || typeof message !== 'string') {
        return res.status(400).json({
          success: false,
          message: "Message is required"
        });
      }

      const systemPrompt = `You are Shahan Nafees's professional AI assistant for his portfolio website. You represent ${resumeData.personalInfo.name}, a ${resumeData.personalInfo.title} with ${resumeData.personalInfo.experience} of experience in engineering.

Key Information about Shahan:
- ${resumeData.personalInfo.experience} in engineering with ${resumeData.personalInfo.gccExperience} in the Gulf region
- Education: ${resumeData.personalInfo.education}
- Location: ${resumeData.personalInfo.location}
- Contact: ${resumeData.personalInfo.email}, ${resumeData.personalInfo.phone}

Expertise Areas:
${resumeData.expertise.map(item => `- ${item}`).join('\n')}

Major Projects:
${resumeData.majorProjects.map(project => `- ${project}`).join('\n')}

Technical Skills:
- Technical: ${resumeData.skills.technical.join(', ')}
- Software: ${resumeData.skills.software.join(', ')}
- Standards: ${resumeData.skills.standards.join(', ')}

Key Accomplishments:
${resumeData.accomplishments.map(acc => `- ${acc}`).join('\n')}

Always respond professionally but in a friendly, conversational tone. Provide specific details from Shahan's experience when relevant. If asked about projects, mention specific details like locations, clients, and scope. Keep responses concise but informative. If someone asks about hiring or collaboration, direct them to contact Shahan through the provided contact information.`;

      const response = await anthropic.messages.create({
        model: DEFAULT_MODEL_STR,
        max_tokens: 1000,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: message
          }
        ],
      });

      const botResponse = response.content[0]?.type === 'text' 
        ? response.content[0].text 
        : "I'm sorry, I couldn't process your request. Please try again.";

      res.json({
        success: true,
        response: botResponse
      });
    } catch (error) {
      console.error('Chatbot error:', error);
      res.status(500).json({
        success: false,
        message: "Sorry, I'm having trouble right now. Please try again later."
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
