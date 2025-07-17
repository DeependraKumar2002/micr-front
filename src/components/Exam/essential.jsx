
import React, { useRef, useState } from 'react';

import Anatomymore from "../ExamMore/essentialmore";
const essential = () => {
  const tableRef = useRef(null);

  const scrollLeft = () => {
    tableRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    tableRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  const [showMore, setShowMore] = useState(false);

  return (
    <div className="px-4 py-10 md:px-10 bg-white text-sm text-black font-sans  mt-20">
      <h2 className="text-lg md:text-xl font-bold mb-6 text-center uppercase">
        MICR STEP 3 (A) – Essential Radiology and Long cases
      </h2>

      {/* Scrollable Table */}
      <div
        ref={tableRef}
        className="overflow-x-auto border border-black rounded max-w-full md:max-w-[900px] mx-auto"
      >
        <table className="w-full border-collapse text-left min-w-[800px]">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-black px-4 py-4 font-semibold">Module / paper / section / station</th>

              <th className="border border-black px-4 py-4 font-semibold">Eligibility*</th>
              <th className="border border-black px-4 py-4 font-semibold">Number of questions, mode</th>
              <th className="border border-black px-4 py-4 font-semibold">Duration of exam</th>
              <th className="border border-black px-4 py-4 font-semibold">Total Marks</th>
            </tr>
          </thead>
          <tbody>
            <tr className="h-24">
              <td className="border border-black px-4 py-2 whitespace-nowrap">MICR Part 3(A) </td>
              <td className="border border-black px-4 py-2">
                <li>Passed step 1, step 2 examinations And </li>
                <li>Completed
                  radiology training
                  – 18 months for
                  step 3A and 36
                  months for step
                  3B (or)
                </li>
                <li>MD, DNB degree
                  holders (or)
                </li>
                <li>DMRD + one
                  year of senior
                  resident training
                  post in Radiology
                  (or)
                </li>
                <li>DMRD only + 3
                  years of
                  consultant
                  experience</li>
              </td>

              <td className="border border-black px-4 py-2 "> <strong>Step 3A. </strong> A1: Essential Radiology reporting (plain Radiographs / Normal / abnormal /
                Emergency imaging) (computer based) <br /> <strong>50 Case</strong><br /> <br /> A2: Long cases writing (computer based) <br /> <strong>100 cases
                </strong></td>
              <td className="border border-black px-4 py-2">60 minutes
                <br />
                <br /> <br /> <br /> <br /> <br /> 110 minutes
              </td>
              <td className="border border-black px-4 py-2">50 <br /><br /> <br /> <br /> <br /> <br /> 100</td>

            </tr>
          </tbody>
        </table>
      </div>

      {/* Prev/Next Buttons (only on small/medium screens) */}
      <div className="flex justify-between mt-3 sm:px-4 lg:hidden">
        <button
          onClick={scrollLeft}
          className="px-3 py-1 text-sm text-gray-700 border border-gray-400 rounded bg-transparent hover:bg-gray-100"
        >
          ⬅ Prev
        </button>
        <button
          onClick={scrollRight}
          className="px-3 py-1 text-sm text-gray-700 border border-gray-400 rounded bg-transparent hover:bg-gray-100"
        >
          Next ➡
        </button>
      </div>

      {/* Eligibility and Key Points */}
      <div className="px-4 py-6 md:px-10 text-sm text-black font-sans leading-relaxed lg:ml-55 lg:w-[70%]">
        <ul className="list-disc pl-6 space-y-4">
          <strong>Important information on MICR 3A
          </strong>
          <li>A1- Essential Radiology reporting: Normal radiographs may also be included. Each image needs to be classified as
            normal or abnormal by selecting the appropriate response; for each abnormal response, the identified abnormality/
            appropriate diagnosis to be typed in the relevant box. Plain radiograph (including trauma) may form about 30 to 40
            questions out of total 50 cases; remaining will be emergency and trauma related cases in any imaging modality but
            will have only one or two selected images per case. Normal Radiographs can form 20-40% of the packet.
            <br /><li> If the answer is incorrect – the mark awarded will be zero. Score of 1 if correctly classified as normal; if
              abnormal, score of 1 for correct classification and identification of abnormality. Incorrectly classified (false
              negative, false positive) answer will be awarded zero mark. A rightly classified answer with wrongly
              identified abnormality/ diagnosis will be awarded zero mark.</li>
            <li>A2- Long cases reporting : The candidate has to type in the appropriate box – related to ‘observations’,
              ‘interpretation’, ‘diagnosis’, ‘differential diagnosis’, ‘further management’ or address other relevant questions</li>
            <li>Long cases scoring: Each case is graded as points by the assigned examiner.</li>
            <li>Overall score of 66 points needed to pass the long cases reporting section
              <ul>
                <li>  Within the 66 points the following combinations are deemed as ‘pass’ in this section
                  <ul>
                    <li>- One 3 point score + one 5 point scores</li>
                    <li>- Three 5 point scores + no 3 point score</li>
                  </ul>
                </li>
                <li> Even more than 66 points, the following combination deemed a ‘fail’ in this section
                  <ul>
                    <li>- Two (or more) 3 point or less scores</li>
                    <li>- Four (or more) 5 point or less scores</li>
                  </ul>
                </li>
              </ul>
            </li>


          </li>

        </ul>

        {/* Extra Details Section */}
        <div className="mt-6 space-y-4">
          <h3 className="text-base font-semibold underline">Eligibility Criteria -</h3>
          <p><strong>A. Eligibility for MICR registration:</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Indian candidates in approved Institutions having completed or pursuing full time post graduate course training such as MD/DNB/DMRD – recognized by National board, NMC or Central Government approved University.
            </li>
            <li>
              International candidates in Postgraduate Radiology and Imaging full time training program approved by the respective country’s National board or University.
            </li>
          </ul>

          <p><strong>B. Definition of Indian and international Candidate for the purpose of MICR registration:</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Indian candidates – Candidates pursuing or completed Radiology degree course in India and are Indian citizens at the time of application for each part of MICR and should be IRIA member (PLM/LM).
            </li>
            <li>
              International candidates – Indian origin students pursuing or completed Radiology degree course outside India or anyone with non-Indian passports (IRIA membership is not mandatory for international candidates).
            </li>
          </ul>

          <p><strong>C. Eligibility for writing MICR STEP 3 (A)- Certifying Exam :</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>3A: </strong>Candidates should have completed at least 18 months of post-graduate Radiology training  </li>
            <li>
              Candidates need to pass A1; Essential Radiology reporting A2: long cases reporting (both components to have the
              similar format and to be conducted in designated centres) .  </li>
            <li>
              Passing both components of 3A to be declared successful; In case of failure in one component, the candidate has to
              repeat both components again.   </li>
            <li>Candidate can choose to take step 3A alone and need to be passed before taking 3B.
            </li>
            <li><strong>3B:</strong> Candidates should have completed at least 3 years (36 months) of post-graduate Radiology training (such
              as MD, DNB) OR DMRD + one year of senior residency (SR) and all passing and completion certificates to be
              uploaded</li>
            <li>Candidates completed DMRD and has not completed senior residency training, are still eligible to write part 3, if
              they have completed 3 years of full-time consultant (self-employed or employed) radiologist experience after
              DMRD. </li>
            <li>For those completed 3 years of post-graduate training but still waiting for results or degree, still can take the part 3
              exam, as long as 36 months of training is certified by the Director or Head of the department and endorsed by the
              head of the institution but results will be withheld till the university results are announced in such cases and the
              candidate has to send in their pass or degree certificate. </li>












          </ul>

          {showMore && <Anatomymore />}

          <div className="pt-4 flex justify-end">
            <button
              className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-600 hover:text-white transition-all duration-200"
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? "Show Less" : "Read More"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default essential
