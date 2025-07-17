import React, { useRef, useState } from "react";
import Anatomymore from "../ExamMore/Anatomymore";

const Radiologyt = () => {
  const tableRef = useRef(null);

  const scrollLeft = () => {
    tableRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    tableRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  const [showMore,setShowMore] = useState(false)
  
  return (
    <div className="px-4 py-10 md:px-10 bg-white text-sm text-black font-sans mt-20">
      <h2 className="text-lg md:text-xl font-bold mb-6 text-center uppercase">
        MICR: Details - MICR Step 1 – Anatomy Module
      </h2>

      {/* Scrollable Table */}
      <div
        ref={tableRef}
        className="overflow-x-auto border border-black rounded max-w-full md:max-w-[900px] mx-auto"
      >
        <table className="w-full border-collapse text-left min-w-[800px]">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-black px-4 py-4 font-semibold">
                Module / paper / section / station
              </th>
              <th className="border border-black px-4 py-4 font-semibold">
                Content
              </th>
              <th className="border border-black px-4 py-4 font-semibold">
                Eligibility*
              </th>
              <th className="border border-black px-4 py-4 font-semibold">
                Number of questions, mode
              </th>
              <th className="border border-black px-4 py-4 font-semibold">
                Duration of exam
              </th>
              <th className="border border-black px-4 py-4 font-semibold">
                Total Marks
              </th>
              <th className="border border-black px-4 py-4 font-semibold">
                Comments
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="h-24">
              <td className="border border-black px-4 py-2 whitespace-nowrap">
                Anatomy Module
              </td>
              <td className="border border-black px-4 py-2">
                Anatomy, variants & Embryology (Relevant to radiology)
              </td>
              <td className="border border-black px-4 py-2">
                Radiologist in training who have completed at least SIX months
                of radiology training at the time of examination as part of MD
                (RD) or DNB or DMRD, as recognized by Universities and Medical
                Council of India/NMC.
              </td>
              <td className="border border-black px-4 py-2 whitespace-nowrap">
                100 questions <br />
                Computer based
              </td>
              <td className="border border-black px-4 py-2">2 hours</td>
              <td className="border border-black px-4 py-2">200</td>
              <td className="border border-black px-4 py-2">
                Anatomy questions – Image based / Text based questions – SBA type.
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
              Candidates who are in a postgraduate training programme should be certified by the Clinical Director / head of the department / endorsed by the head of the institution.
              <p className="text-gray-600 mt-1">This certification must be uploaded during the registration process.</p>
            </div>
          </li>
          <li>
            <div>
              Candidates may attempt both modules together (in a single sitting) or at separate sittings, in any order.
              <p className="text-gray-600 mt-1">Exams can be scheduled flexibly, but fees do not change based on module selection.</p>
            </div>
          </li>
          <li>
            <div>
              Candidates need to pass both physics and anatomy modules to be successful at STEP I of the MICR examination.
              <p className="text-gray-600 mt-1">Only passing both modules qualifies the candidate for advancement.</p>
            </div>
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

          <p><strong>C. Eligibility for writing MICR Step 1 exam – (basic modules):</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Radiologist in training who have completed at least 9 months of post graduate radiology training as part of MD (RD) or DNB or DMRD, recognized by Central Government approved Universities, National board / NMC at the time of Step 1 examination.
            </li>
            <li>
              All the Radiology post graduate degree holders from India and any abroad country are also eligible to appear (as per prevailing Govt of India international regulations), subject to verification by office about the training etc.
            </li>
            <li>
              Candidates who are in a postgraduate training programme should be certified by the Director / head of the department and endorsed by the head of the institution; this needs to be uploaded during the registration process.
            </li>
            <li>
              This part consists of two modules – Radiological Anatomy / techniques and Physics. Candidates may attempt both modules together (in a single sitting) – usually conducted on a single day, in any order but fees do not vary (see FAQ).
            </li>
            <li>
              Candidates need to pass both modules (anatomy and physics) to be successful at STEP I of the MICR examination.
            </li>
          </ul>
          {showMore && <div>
            <Anatomymore />
          </div>}

          {/* Read More Button aligned to right */}
<div className="pt-4 flex justify-end">
  <button
    className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-600 hover:text-white transition-all duration-200"
    onClick={() => setShowMore(!showMore)}
  >
    Read More
  </button>
</div>
</div>
      </div>
    </div>
  );
};

export default Radiologyt;
