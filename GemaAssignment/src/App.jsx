import React, { useState } from 'react';
import { Share2, HelpCircle, Lock } from 'lucide-react';
import studentData from './studentData';


const getFeedback = (skill, score, testType) => {
  const s = skill.toLowerCase();

  if (testType === 'CEFR') {
    if (score === 'C2') return "Demonstrates excellent fluency and coherence with rare to no pauses. Native-like control.";
    if (score === 'C1') return "Demonstrates excellent fluency. Uses a wide range of vocabulary and idioms with rare mistakes.";
    if (score === 'B2') return "Demonstrates generally good fluency. Proficient in using sophisticated vocabulary but may pause occasionally.";
    if (score === 'B1') return "Demonstrates reasonable fluency. Capable of speaking at length but may lose coherence at times.";
    if (score === 'A2') return "Demonstrates below average fluency. Uses simple sentences but regularly makes grammatical mistakes.";
    return "Needs remedial training. Speech is often incoherent or limited to isolated words.";
  }


  let max = studentData.tests[testType].maxScore || 100;
  let percent = (score / max) * 100;

  
  if (percent >= 85) { 
    if (s === 'overall') return "Excellent performance. Demonstrates excellent fluency and coherence with rare to no pauses. Uses perfect colloquial grammar.";
    if (s === 'pronunciation') return "Uses a full range of pronunciation features with precision and subtlety. Effortless to understand.";
    if (s === 'fluency') return "Speaks fluently with only rare repetition or self-correction. Develops topics fully and appropriately.";
    if (s === 'vocabulary') return "Uses vocabulary with full flexibility and precision. Uses idiomatic language naturally and accurately.";
    if (s === 'grammar') return "Uses a full range of structures naturally and appropriately. Produces consistently accurate structures.";
    return "Excellent performance.";
  } 
  else if (percent >= 60) { 
    if (s === 'overall') return "Good performance. Demonstrates generally good fluency and coherence but may take occasional pauses.";
    if (s === 'pronunciation') return "Confidently uses a range of pronunciation features. Can be easily understood despite some accent.";
    if (s === 'fluency') return "Speaks at length without noticeable effort. May demonstrate hesitation due to searching for vocabulary.";
    if (s === 'vocabulary') return "Has a wide enough vocabulary to discuss topics at length. Generally paraphrases successfully.";
    if (s === 'grammar') return "Uses a mix of simple and complex structures. May make frequent mistakes with complex structures.";
    return "Good performance.";
  } 
  else { 
    if (s === 'overall') return "Needs improvement. Demonstrates below average fluency and coherence. May need remedial training.";
    if (s === 'pronunciation') return "Uses a limited range of pronunciation features. Mispronunciations are frequent and cause difficulty for the listener.";
    if (s === 'fluency') return "Cannot respond without noticeable pauses. May speak slowly with frequent repetition.";
    if (s === 'vocabulary') return "Uses simple vocabulary to convey personal information. Has insufficient vocabulary for less familiar topics.";
    if (s === 'grammar') return "Produces basic sentence forms but subordinate structures are rare. Errors are frequent.";
    return "Needs improvement.";
  }
};



const getScoreColor = (score, testType) => {
  if (testType === 'CEFR') return (score === 'C1' || score === 'C2') ? "text-green-600" : "text-yellow-600";
  
  let max = studentData.tests[testType].maxScore;
  let percent = (score / max) * 100;
  
  if (percent >= 85) return "text-green-600";
  if (percent >= 60) return "text-yellow-600";
  return "text-red-500";
};

const getBarColor = (score, testType) => {
  if (testType === 'CEFR') return (score === 'C1' || score === 'C2') ? "bg-green-500" : "bg-yellow-400";

  let max = studentData.tests[testType].maxScore;
  let percent = (score / max) * 100;

  if (percent >= 85) return "bg-green-500";
  if (percent >= 60) return "bg-yellow-400";
  return "bg-red-500";
};

const getBarWidth = (score, testType) => {
  if (testType === 'CEFR') {
    const map = { "A0": 5, "A1": 15, "A2": 35, "B1": 55, "B2": 75, "C1": 90, "C2": 100 };
    return map[score] || 0;
  }
  return (score / studentData.tests[testType].maxScore) * 100;
};



const ScoreBadge = ({ data }) => (
  <div className="flex flex-col items-center">
    <div className="w-40 overflow-hidden rounded-b-full rounded-t-xl shadow-md transform transition-transform hover:scale-105">
      <div className="bg-[#00a8e8] text-white py-2 text-center font-semibold tracking-wide uppercase">
        {data.label}
      </div>
      <div className="bg-[#7cb518] text-white h-32 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold">{data.overall}</span>
        {data.maxScore && <span className="text-green-100 text-sm mt-1">out of {data.maxScore}</span>}
      </div>
    </div>
    <div className="mt-3 flex items-center text-blue-500 text-sm font-medium cursor-pointer hover:underline">
      <HelpCircle size={16} className="mr-1" />
      Scoring guide
    </div>
  </div>
);

const SkillRow = ({ skill, score, testType }) => (
  <div className="mb-5">
    <div className="flex justify-between items-end mb-1">
      <span className="text-gray-600 font-medium capitalize">{skill}</span>
      <span className={`font-bold ${getScoreColor(score, testType)}`}>
        {score} <span className="text-xs text-gray-400 font-normal">
          {testType !== 'CEFR' && `/${studentData.tests[testType].maxScore}`}
        </span>
      </span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
      <div 
        className={`h-2.5 rounded-full transition-all duration-700 ${getBarColor(score, testType)}`} 
        style={{ width: `${getBarWidth(score, testType)}%` }}
      ></div>
    </div>
  </div>
);

const FeedbackItem = ({ title, score, testType }) => (
  <div className="mb-6 border-b border-gray-100 pb-4 last:border-0">
    <h4 className="text-lg font-medium text-gray-800 mb-1">
      <span className="capitalize">{title}</span> 
      <span className={`ml-2 text-base font-bold ${getScoreColor(score, testType)}`}>({score})</span>
    </h4>
    <p className="text-gray-600 text-sm leading-relaxed">
      {getFeedback(title, score, testType)}
    </p>
  </div>
);



function App() {
  const [activeTab, setActiveTab] = useState('GEMA');
  const currentTest = studentData.tests[activeTab];

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 font-sans">
      <div className="max-w-5xl mx-auto bg-white shadow-sm rounded-lg overflow-hidden border border-gray-200">
       
    
        <header className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{studentData.name}</h1>
            <p className="text-gray-500 text-sm mb-2">{studentData.date}</p>
            <div className="flex items-center space-x-2 text-sm text-blue-500 font-medium">
                <Lock size={28} className="bg-yellow-100 text-yellow-700 p-1 rounded" />
                <a href={studentData.certificateLink} className="hover:underline">Report Link</a>
                <Share2 size={14} />
            </div>
          </div>
          <div className="text-right mt-4 md:mt-0">
            <div className="text-4xl font-extrabold tracking-tighter">
              <span className="text-blue-600">GEMA</span><span className="text-cyan-400 text-3xl">.ai</span>
            </div>
          </div>
        </header>

        <main className="p-8">
      
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b pb-2">
            <h2 className="text-xl font-bold text-gray-800">Summary of scores</h2>
            <div className="flex gap-1 bg-gray-50 p-1 rounded-lg mt-2 md:mt-0">
               {Object.keys(studentData.tests).map(key => (
                 <button 
                   key={key} 
                   onClick={() => setActiveTab(key)}
                   className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors 
                     ${activeTab === key ? 'bg-cyan-500 text-white shadow-sm' : 'text-gray-500 hover:bg-gray-200'}`}
                 >
                   {studentData.tests[key].label}
                 </button>
               ))}
            </div>
          </div>

         
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
            <div className="md:col-span-4 flex justify-center md:justify-start">
               <ScoreBadge data={currentTest} />
            </div>
            <div className="md:col-span-8 space-y-2">
              {Object.entries(currentTest.skills).map(([skill, score]) => (
                <SkillRow key={skill} skill={skill} score={score} testType={activeTab} />
              ))}
            </div>
          </div>

          <section className="bg-gray-50 p-6 rounded-xl border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">Descriptive feedback</h3>
            <FeedbackItem title="Overall" score={currentTest.overall} testType={activeTab} />
            {Object.entries(currentTest.skills).map(([skill, score]) => (
               <FeedbackItem key={skill} title={skill} score={score} testType={activeTab} />
            ))}
          </section>

        </main>
      </div>
    </div>
  );
}

export default App;