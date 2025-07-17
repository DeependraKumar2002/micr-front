import React, { useRef, useState } from 'react';
import Anatomymore from "../ExamMore/micr2more";

const Micr2 = () => {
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
        MICR STEP 2 (CORE– Clinically oriented reasoning and evaluation)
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
              <th className="border border-black px-4 py-4 font-semibold">Content</th>
              <th className="border border-black px-4 py-4 font-semibold">Eligibility*</th>
              <th className="border border-black px-4 py-4 font-semibold">Number of questions, mode</th>
              <th className="border border-black px-4 py-4 font-semibold">Duration of exam</th>
              <th className="border border-black px-4 py-4 font-semibold">Total Marks</th>
              <th className="border border-black px-4 py-4 font-semibold">Comments</th>
            </tr>
          </thead>
          <tbody>
            <tr className="h-24">
              <td className="border border-black px-4 py-2 whitespace-nowrap">Paper 1 </td>
              <td className="border border-black px-4 py-2">Neuroradiology
                & spine, Head
                & Neck,
                Thoracic,
                Cardiovascular
                imaging
              </td>
              <td className="border border-black px-4 py-2">
                Candidates who have passed MICR Part I and have completed 24 months of an approved residency in Radiology. </td>
              <td className="border border-black px-4 py-2 whitespace-nowrap">100 questions </td>
              <td className="border border-black px-4 py-2">90 Min</td>
              <td className="border border-black px-4 py-2">100</td>
              <td className="border border-black px-4 py-2">
                Each of the papers consists of e theory question or image based questions All are. SBA
              </td>
              
            </tr>
              <td className="border border-black px-4 py-2 whitespace-nowrap">Paper 2  </td>
              <td className="border border-black px-4 py-2">GI & hepatobiliary system,urinary tract & male reproductive System, MSK.
              </td>
              <td className="border border-black px-4 py-2">
                </td>
              <td className="border border-black px-4 py-2 whitespace-nowrap">100 questions </td>
              <td className="border border-black px-4 py-2">90 Min</td>
              <td className="border border-black px-4 py-2">100</td>
              <td className="border border-black px-4 py-2">
              
              </td>
              <tr>
                <td className="border border-black px-4 py-2 whitespace-nowrap">Paper 3  </td>
              <td className="border border-black px-4 py-2">Fetal / female pelvis, Breast, Paediatrics,drugs / contrast

              </td>
              <td className="border border-black px-4 py-2">
                 </td>
              <td className="border border-black px-4 py-2 whitespace-nowrap">100 questions </td>
              <td className="border border-black px-4 py-2">90 Min</td>
              <td className="border border-black px-4 py-2">100</td>
              <td className="border border-black px-4 py-2">
              
              </td>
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
          <li>
            <div>
              Onco-imaging, intervention, emergency radiology, Endocrine, Multi-organ disease, post operative imaging, clinical
              questions, non-imaging tests related questions, histopathology & cytopathology, radiology-pathology correlation
              can be included in any of the Part 2A papers.

            </div>
          </li>
          <li>
            <div>
              Candidates who are in a postgraduate training programme should be certified by the Clinical Director / head of the
              department /endorsed by the head of the institution of completion of 12 months training
            </div>
          </li>
          <li>
            <div>
              Candidates need to pass all 3 papers separately to be successful at STEP 2 of the MICR examination.
            </div>
          </li>
        </ul>

        {/* Extra Details Section */}
        <div className="mt-6 space-y-4">
          <h3 className="text-base font-semibold underline">Eligibility Criteria -</h3>
          <p><strong>A. Eligibility for MICR registration:</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
             Indian candidates in approved Institutions having completed or pursuing full time post graduate course training such
as MD/DNB/DMRD – recognized by National board, NMC or Central Government approved University.
 </li>
            <li>
              International candidates in Postgraduate Radiology and Imaging full time training program approved by the
respective country’s National board or University. </li>
          </ul>

          <p><strong>B. Definition of Indian and international Candidate for the purpose of MICR registration:</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
             Indian candidates’ - Candidates pursuing or completed Radiology degree course in India and are Indian citizens at
the time of application for each part of MICR and should be IRIA member (PLM/LM).  </li>
            <li>
             International candidates – Indian origin students pursuing or completed Radiology degree course outside India or anyone with non-Indian passports (IRIA membership is not mandatory for international candidates).  </li>
          </ul>

          <p><strong>C. Eligibility for writing MICR Step 2 Exam – (basic modules):</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Candidates who have passed MICR step I and have completed 15 months of an approved post graduate training (at
the time of examination) in Radiology, can attempt step 2; passing step 2 is mandatory before taking step 3A
 </li>
            <li>
             Candidates need to pass all three papers under step 2 for successful completion. In case of failure even in one paper,
the candidate has to repeat all 3 papers again.   </li>
            <li>
              Candidates who are in a postgraduate training programme should be certified by the Director / head of the
department and endorsed by the head of the institution; this needs to be uploaded during the registration process.  </li>


           <strong> <p>Changes from 2024: the previous step 2B has been moved– to combine with Step 3 – as single exam (to be called as
step3A/3B) – having four components A1; Essential Radiology reporting A2: long cases reporting (both components
to have the similar format and to be conducted in designated computer centre); B1: Viva B2: Osce (both
components similar to current Step 3) both A & B components will be conducted on separate days within the same
week or weekend (please see regulations for step 3 below for passing criteria).
</p>
<br />
<br />

<p>Candidate can choose to take step 3A alone and to be passed before taking 3B.
If the candidate All components to be cleared by the candidate at the same time to clear the entire Step 3. The
existing candidates who has failed Step 2B, hereafter will have to take Step 3 – directly as single exam. </p></strong>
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

export default Micr2;
