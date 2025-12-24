const studentData = {
  name: "Yash Bhandari",
  date: "Oct 24, 2025",
  id: "a497b39391",
  certificateLink: "#",
  tests: {
    GEMA: { 
      label: "GEMA", 
      maxScore: 9, 
      overall: 7, 
      skills: { pronunciation: 8.3, fluency: 9.0, vocabulary: 6.2, grammar: 6.2 } 
    },
    CEFR: { 
      label: "CEFR", 
      maxScore: null, 
      overall: "B2", 
      skills: { pronunciation: "C1", fluency: "C2", vocabulary: "B2", grammar: "B2" } 
    },
    IELTS: { 
      label: "IELTS", 
      maxScore: 9, 
      overall: 6.5, 
      skills: { pronunciation: 7.0, fluency: 7.5, vocabulary: 6.0, grammar: 5.5 } 
    },
    PTE: { 
      label: "PTE", 
      maxScore: 90, 
      overall: 62, 
      skills: { pronunciation: 70, fluency: 81, vocabulary: 54, grammar: 52 } 
    },
    TOEFL: { 
      label: "TOEFL", 
      maxScore: 120, 
      overall: 92, 
      skills: { pronunciation: 24, fluency: 26, vocabulary: 20, grammar: 22 } 
    },
  }
};

export default studentData;