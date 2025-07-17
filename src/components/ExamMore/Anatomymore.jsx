import React from 'react';

const Anatomymore = () => {
  return (
    <div className="px-4 py-10 md:px-10 bg-white text-sm text-black font-sans leading-relaxed  mt-20">
      <h1 className="text-xl md:text-2xl font-bold mb-6 text-center uppercase">
        How to Prepare for MICR Step 1 Module 1 – Imaging Anatomy
      </h1>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Existing Content */}
        <section>
          <p>
            • Both exams are administered online in designated centres as per other communications.
            <br />
            • Every candidate will be provided a COVID-safe environment as per space guidelines, high resolution monitor, keyboard, and mouse. Further details will be sent with Hall ticket.
            <br />
            • This year onwards, the anatomy module pattern changes slightly; instead of typing the answer, the candidate should choose the best answer from the options given, and the question may be based on the given image or text.
            <br />
            • Exams are administered on the same day – morning and afternoon sessions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mt-6 mb-2 underline">MICR Module 1 – Imaging Anatomy</h2>

          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong>This examination tests the knowledge of the candidate with respect to:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>Anatomy pertinent to all imaging modalities</li>
                <li>Factual anatomical knowledge and techniques relevant to imaging and patient management</li>
                <li>Variants of normal structures and their importance</li>
                <li>Relevant physiological functions, embryology, and normal appearances</li>
              </ul>
            </li>

            <li>
              <strong>There are two types of questions:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-2">
                <li>
                  <strong>Image-based SBA (75 questions):</strong> Radiological image with arrow or labels (A–E), followed by a question. The candidate must choose the single best answer.
                </li>
                <li>
                  <strong>Text-based SBA (75 questions):</strong> Traditional MCQ format where the candidate chooses the best response.
                </li>
                <li>Correct answer: 1 mark. Incorrect/unanswered: 0 mark. <strong>No negative marking.</strong></li>
                <li><strong>Total time allotted:</strong> 150 minutes.</li>
              </ul>
            </li>

            <li>
              <strong>Resources for preparation for the exam:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>
                  <strong>ICRI teachings:</strong> Anatomy every Monday, Physics every Tuesday (by academic wing of IRIA)
                </li>
               
                <li>Daily anatomy question sessions after lectures</li>
                <li>MICR exam prep sessions on Sundays (check flyers)</li>
                <li>
                  <strong>Recommended books:</strong> Ryan & McNicholus (Radiological Anatomy), Weir and Abrahams (Atlas), IRIA/ICRI Clinical Radiology, basic anatomy books, videos and scholarly articles.
                </li>
              </ul>
            </li>
          </ol>
        </section>

        {/* NEW CONTENTS SECTION */}
        <section className="mt-10">
          <h2 className="text-lg font-bold underline text-center mb-4">Syllabus</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>PREAMBLE</li>
            <li>SPECIFIC LEARNING OBJECTIVES OF CURRICULUM</li>
            <li>
              SUBJECT SPECIFIC COMPETENCIES OF CURRICULUM
              <ol className="list-[upper-alpha] pl-5 space-y-1">
                <li>Cognitive Domain</li>
                <li>Affective Domain</li>
                <li>
                  Psychomotor Domain
                  <ol className="list-[lower-alpha] pl-5 space-y-1">
                    <li>Interpretation of images</li>
                    <li>Skills in performing a procedure</li>
                  </ol>
                </li>
              </ol>
            </li>
            <li>SYLLABUS summary</li>
            <li>Components of training & Assessment process</li>
            <li>Suggested reading</li>
            <li>SYLLABUS – DETAILED – including System based Radiology, Physics, Procedures/Basic life support</li>
            <li>
              ANNEXURES:
              <ol className="list-[lower-roman] pl-5 space-y-1">
                <li>Log book</li>
                <li>Rotational posting Summary</li>
                <li>Competency based curriculum – all forms</li>
              </ol>
            </li>
            <li>Guidelines for recording thesis/research/ other educational activities and related forms.</li>
            <li>MICR examination – summary document</li>
          </ol>
        </section>
      </div>
    </div>
  );
};

export default Anatomymore;
