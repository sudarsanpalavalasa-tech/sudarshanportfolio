import photo from './profile.jpg';
import resume from './Sudarsan_Resume.pdf';
import yolov8 from './yolov8.svg';
import sentiment from './sentiment.svg';
import deepfake from './deepfake.svg';
// Single source of public content. Phase 3 replaces this with Supabase reads.
// null / empty means "not provided yet": the UI shows a placeholder, never invented text.

export const profile = {
  name: 'Sudarshan Palavalasa',
  title: 'AI & Machine Learning Enthusiast',
  roles: ['AI & Machine Learning Enthusiast', 'Python Developer', 'Computer Vision Enthusiast',
    'Machine Learning Developer', 'AI Application Developer'],
  location: 'Visakhapatnam, Andhra Pradesh, India',
  email: 'sudarsanpalavalasa@gmail.com',
  github: 'https://github.com/sudarsanpalavalasa-tech',
  githubUser: 'sudarsanpalavalasa-tech',
  linkedin: 'https://www.linkedin.com/in/sudarsan-palavalasa-90bb91344/',
  photoUrl: photo as string | null,
  resumeUrl: resume as string | null,
  intro: 'BTech student in Artificial Intelligence & Machine Learning, interested in computer vision, language processing and building AI applications with Python.',
  about: [
    'I am a third-year BTech student in Artificial Intelligence & Machine Learning at Sanketika Vidya Parishad Engineering College, expecting to graduate in 2028.',
    'I have a 6-month Python Developer internship with Spotmies LLP. My technical interests include machine learning, computer vision and natural language processing.',
    'I am looking for internships, job opportunities and freelance work in AI/ML and Python development.',
  ],
};

export const skills: Record<string, string[]> = {
  Programming: ['Python', 'Java', 'C', 'JavaScript', 'SQL'],
  Frontend: ['HTML', 'CSS', 'JavaScript'],
  'AI & Machine Learning': ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Natural Language Processing', 'TensorFlow', 'Scikit-learn'],
  'Computer Vision': ['YOLOv8', 'OpenCV'],
  'Backend & Development': ['Django', 'Streamlit'],
  'Developer Tools': ['Git', 'GitHub'],
  Additional: ['Agentic AI Fundamentals', 'Prompt Engineering'],
};

export interface Project {
  slug: string; title: string; summary: string; status: string;
  tech: string[]; image: string | null; github: string | null; demo: string | null;
  details: [heading: string, body: string | null][];
}

const blank = (...headings: string[]): Project['details'] => headings.map(h => [h, null]);

export const projects: Project[] = [
  { slug: 'yolov8-object-recognition', title: 'Object Recognition using YOLOv8', status: 'Completed',
    summary: 'A computer vision project for recognising objects with YOLOv8.',
    tech: ['YOLOv8'], image: yolov8, github: null, demo: null,
    details: blank('Overview', 'Problem statement', 'Solution', 'Implementation details') },
  { slug: 'emotion-sentiment-analysis', title: 'Emotion / Sentiment Analysis', status: 'Completed',
    summary: 'Classifying emotion or sentiment in text using TF-IDF features and machine learning.',
    tech: ['TF-IDF', 'Machine Learning'], image: sentiment, github: null, demo: null,
    details: blank('Overview', 'Problem statement', 'Dataset', 'Text preprocessing', 'TF-IDF features', 'Models', 'Evaluation results') },
  { slug: 'deepfake-detection', title: 'AI-generated Image / Deepfake Detection', status: 'Completed',
    summary: 'Detecting whether an image is AI-generated or manipulated.',
    tech: [], image: deepfake, github: null, demo: null,
    details: blank('Overview', 'Problem statement', 'Detection approach', 'Model and dataset') },
];

export const experience = [
  { position: 'Python Developer Intern', company: 'Spotmies LLP', duration: '6 months', startYear: 2024, description: null as string | null },
];

export const education = [
  { degree: 'BTech – Artificial Intelligence & Machine Learning', institution: 'Sanketika Vidya Parishad Engineering College', when: 'Expected graduation: 2028', endYear: 2028 },
];

// NPTEL "Introduction to LLM" is deliberately left out until completion is verified.
export const certifications = [
  { title: 'Python Developer Intern', organization: 'Spotmies', url: null as string | null },
  { title: 'Agentic AI', organization: 'DataPro', url: null as string | null },
];
