
import React, { useRef, useState } from 'react';
import Anatomymore from "../ExamMore/vivamore";
const viva = () => {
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
        MICR STEP 3 (B) – VIVA AND OSCE (can be taken separately)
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
              <td className="border border-black px-4 py-2 whitespace-nowrap">MICR Part 3(B) </td>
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

              <td className="border border-black px-4 py-2 "> <strong>3B- Case discussion / Viva/ OSCE</strong>
               <br /> Total 4 stations: 3 Viva stations - Each station two subspecialty sessions 1 OSCE – ultrasound and Intervention.
 </td>
              <td className="border border-black px-4 py-2">
               
               <br /><br /><br />
 <strong>Each station
30 minutes
</strong>
<br /><br /><br /><strong>Total 2
hours
</strong>
              </td>
              <td className="border border-black px-4 py-2">0-10 grade for each station</td>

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
          <strong>Important information on MICR 3(B)
          </strong>
          <li>OSCE: These skill sets comprise all those elements of radiology not directly related to radiologic diagnosis, and may
include radiation and patient safety in day-to-day practice, legal requirements (PCPNDT/AERB), management of contrast
reaction, error prevention, patient communication, quality control, critical thinking, professionalism, ethics, tumour board
(MDT),publication, research methodology, biostatistics etc.
</li>
            <li>Please note at OSCE stations, in case a real patient is not available for examination - candidates will be asked based
questions based on images; the questions are mainly related to technique of scan, patient interaction and conduct of
examination.</li>
           
           


   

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

          <p><strong>C. Eligibility for  MICR STEP 3 (B):-</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Step 3(Viva and OSCE) –</strong>components are Viva and OSCE, are parts of the same exam and conducted together in same day; both
sections have to be passed to achieve the eligibility for MICR degree.</li>
<li>If the candidate chooses to take step 3A/3B together (after 36 months of training completion), a separate pass in all
components of 3A (A1, A2) and 3B (Viva / OSCE) are essential for completion of MICR.
</li>
<li>If the candidate fail in 3A and pass in 3B, they have to take both components of step 3 again in the following
manner; they have to attempt 3A separately again, pass this component and then have to appear for 3B again;
however, if they pass 3A and fail in 3B, they are eligible to take only 3B part of step 3 in the next sitting. </li>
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

export default viva;
