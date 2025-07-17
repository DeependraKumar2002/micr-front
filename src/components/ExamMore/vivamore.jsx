import React from 'react'
const data = [
    {
      marks: "0",
      performance: "",
      decision: "discarded/passed over",
    },
    {
      marks: "2",
      performance: "",
      decision: "Fail (no relevant findings / no diagnosis/ no clue)",
    },
    {
      marks: "3",
      performance: "",
      decision:
        "Fail (few minor findings/no diagnosis/poor differential / significant error that may compromise patient life)",
    },
    {
      marks: "4",
      performance: "",
      decision:
        "Fail (few findings given / no diagnosis/ few differentials / not much Management options)",
    },
    {
      marks: "5",
      performance: "",
      decision:
        "Borderline fail (not reached the diagnosis) but DD is ok / reasonable approach – unable to interpret the findings with clinical setting or correlate; clinical discussion limited.",
    },
    {
      marks: "6",
      performance: "",
      decision:
        "Pass (got the findings, reached the DD which included the diagnosis but discussion was slightly fragmented– some clinical clues needed but able to reach the correct course and able to answer the clinical questions.",
    },
    {
      marks: "7",
      performance: "",
      decision:
        "Good pass – all essential findings, diagnosis, reasonable DD, relevant management options",
    },
    {
      marks: "8",
      performance: "",
      decision:
        "Excellent – as above with answering probing questions and clinical discussions",
    },
    {
      marks: "9",
      performance: "",
      decision:
        "Outstanding - from start to end with good clinical correlation, pathological process assessment and answering all relevant probing questions in all aspects of medicine and surgery with complete clinical orientation",
    },
    {
      marks: "10",
      performance: "",
      decision: "Medal contender",
    },
  ];
const vivamore = () => {
  return (
    <div className="px-4 py-10 md:px-10 bg-white text-sm text-black font-sans leading-relaxed">
      <h1 className="text-xl md:text-2xl font-bold mb-6 text-center uppercase">
        How to prepare for MICR Step 3(B) – The final Qualifying Step.

      </h1>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Existing Content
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
                </section> */}

        <section>
          <h2 className="text-lg font-semibold mt-6 mb-2 ">This examination has total of 2 hours of Viva and OSCE inclusive.
            <br />This is conducted in person in a designated center.
          </h2>

          <div className='text-lg font-bold  text-center mb-4'>
            <h1>VIVA and OSCE:
            </h1>


          </div>
          <strong>Every candidate has to go through 4 rooms (in any order)
          </strong> <br />
          <br /><strong>Room 1: Viva – 30 minutes 
</strong> <h2>Examiner 1 – Neuro/neck/ spine – 15 minutes <br />
 Examiner 2 – Chest /CVS – 15 min</h2>
 <strong>Room 2: Viva – 30 minutes 
</strong>
<h2>Examiner 1 – ABDOMEN/PELVIS (GIT/GUT)– 15 minutes <br />
 Examiner 2 – MSK – 15 minutes 
</h2>

<strong>Room 3: Viva – 30 minutes 
</strong>
<h2>Examiner 1 –  Women’s imaging – 15 minutes <br />
 Examiner 2 – paediatrics/ Onco – 15 minutes 
</h2> <br /><br /><strong>(Please note the above demarcation of system is a guideline only; multisystem disorder and few other
cases related to any system may be shown at any rooms in relevant cases – all modality from
Radiograph to functional imaging can be part of the cases) 
</strong>
<strong>Room 4 : OSCE – 30 minutes – BROAD AREAS - ULTRASOUND AND INTERVENTION 
</strong>     
<h3>OSCE INCLUDES TESTING OF</h3>   

<li>Ultrasound skills and knowledge of technique – abdomen, obstetrics, small parts
including MSK/Neck; machine settings 
</li>
<li>Communication skills with patient 
</li>
<li>Ultrasound guided biopsy – demonstration 
</li>
<li>Hardware, catheters, guidewires and other commonly used instruments 
</li>
<li>Legal knowledge -eg: AERB / PCPNDT guidelines and regulations. 
</li>
<li>Ultrasound Cases and clinical approach</li>
<li>Interventional cases and approach 
</li>
</section>
{/* Examiner 1 */}
      <div className="mb-8">
       
          <strong>Example:</strong>
          <br /><br />
          <strong>Examiner 1: 
</strong> <br />  <br />
        <ul className="list-decimal list-inside space-y-2">
          <strong>
          <li>
           Abdomen – Demonstrate Segment 8 of the liver and its
            anatomical landmarks. How would you visualize the posterior aspect of
            the liver if difficult to access?
          </li>
          <li>
           Flashcards – Fetal radiology images with questions on
            technique, diagnosis, and protocols. Technical knowledge will be tested.
          </li>
          <li>
          Small Parts – Skills Demo – Neck, musculoskeletal, or
            soft tissue ultrasound. One or two may be demonstrated on a volunteer.
          </li>
          <li>
          Video Loops– Interpretation of fetal or system-specific
            ultrasound videos.
          </li>
          <li>
            Practical Scanning – Your scanning approach will be
            tested. PCPNDT laws may be discussed.
          </li></strong>
        </ul>
      </div>

      {/* Examiner 2 */}
      <div className="mb-8">
        <strong>Examiner 2</strong> <br /><br />
        <ul className="list-decimal list-inside space-y-2">
          <strong>
          <li>
            All interventional cases can be shown on monitor – presentation, imaging and treatment plan
can be discussed 

          </li>
          <li>
           FNAC / biopsy - the target on this phantom using ultrasound? Which probe you select and
why? .
          </li>
          <li>
            Hard ware – catheters, guidewires, drain tubes, xray tube parts etc. 
          </li>
          <li>
            Contrast – content/ dosage / practical management of reactions .

          </li>
          <li>
           Legal – AERB and PCPNDT regulations .
          </li></strong>
        </ul>
      </div>

      {/* Remarks */}
      <div className="bg-gray-100 p-6 rounded-lg shadow-sm">
        <h3 className="text-xl font-semibold mb-4">Remarks:</h3>
        <ul className="list-disc list-inside space-y-2">
          <strong><li>Viva rooms will have a monitor connected to examiners computer .
</li>
          <li>
            Dicom images will be displayed for each case – using Radiant, Osirix or Horos software.
          </li>
          <li>Each case will be marked by the examiner 
.</li>
          <li>
           No feedback about the performance will be given by the examiner on the day; results will be
announced in 2 to 3 weeks. 

          </li>
          <li>
            No electronic equipment allowed inside the viva; all to be handed over / kept in designated place. 

          </li>
          <li>
           OSCE room – ultrasound machine and volunteer will be present. 
          </li> </strong>
        </ul>
      </div>
  

      {/* table */}
      <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">
        Markings and Guidelines for marks:
      </h2>
       <div className="overflow-x-auto"></div>
        <table className="table-fixed w-full border border-black text-[14px]">
          <thead>
            <tr className="bg-white">
              <th className="border border-black px-3 py-2 w-[60px]">Marks</th>
              <th className="border border-black px-3 py-2 w-[150px]">
                Performance
              </th>
              <th className="border border-black px-3 py-2">Decision</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => {
              const isFail = parseInt(row.marks) <= 5;
              return (
                <tr key={index}>
                  <td className="border border-black px-3 py-2 text-center">
                    {row.marks}
                  </td>
                  <td className="border border-black px-3 py-2 text-center">
                    {row.performance}
                  </td>
                  <td
                    className={`border border-black px-3 py-2 ${
                      isFail ? "text-red-600 font-medium" : ""
                    }`}
                  >
                    {row.decision}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
    </div>   <div className="p-6 text-sm leading-relaxed text-black mt-20">
      <p className="mb-2">
        <strong>A minimum of 6 or 7</strong> needed to pass that particular viva.
      </p>
      <p className="mb-2">
        Overall, from <strong>8 examiners</strong> – the total score should be <strong>50*</strong> – to pass.
      </p>
      <p className="mb-2">
        Max one score of <strong>5</strong> allowed, provided the total has reached <strong>50*</strong>
      </p>
      <p className="mb-2">
        Any score of <strong>4</strong> may lead to fail in step 3 MICR; if the candidate total reaches beyond 50 in
        spite of only one score of 4, there will be deliberations on the performance again by the respective examiner
        before the final result.
      </p>
    </div>  </div>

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
    


   
  );
};
export default vivamore;
