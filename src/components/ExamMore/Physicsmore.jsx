import React from 'react';

const Anatomymore = () => {
    return (
        <div className="px-4 py-10 md:px-10 bg-white text-sm text-black font-sans leading-relaxed  mt-20">
            <h1 className="text-xl md:text-2xl font-bold mb-6 text-center uppercase">
                How to Prepare for MICR Step 1 Module 2 – Physics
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
                    <h2 className="text-lg font-semibold mt-6 mb-2 underline">MICR Module 2 – Physics</h2>

                    <ol className="list-decimal pl-5 space-y-4">
                        <li>
                            <strong>This examination tests the knowledge of the candidate with respect to:</strong>
                            <ul className="list-disc pl-5 mt-1 space-y-1">
                                <li>All basic Physics pertinent to all imaging modalities </li>
                                <li>Radiation safety, regulations in Imaging and patient management. </li>
                                <li> Application of physics in day to day scanning. </li>

                            </ul>
                        </li>

                        <li>
                            <strong>There is only one type of question in this nodule :</strong>
                            <ul className="list-disc pl-5 mt-1 space-y-2">
                                <li>
                                    <strong>True or false type:</strong> A statement or stem is given as a question followed by five
                                    responses; each response to be marked as true or false; correct marking of each
                                    response carries one mark; incorrect or unanswered responses will carry zero mark.
                                </li>

                            </ul>
                        </li>

                        <li>
                            <strong> Resources for preparation for the exam.</strong>
                            <ul className="list-disc pl-5 mt-1 space-y-1">
                                <li>
                                    ICRI teachings by ICRI, academic wing of IRIA: the world’s longest teaching session in
                                    Radiology and Imaging at the lowest cost ever; anatomy component is taught on every
                                    Monday and Physics component on every Tuesday.

                                </li>

                                <li>Please register for the teaching sessions: all information available on iria.org.in and
                                    link sent in all social medial groups.
                                </li>
                                <li>In addition to teaching physics on every Tuesday, there are exam question-based
                                    sessions after every lecture.
                                </li>
                                <li>
                                    Further MICR related exam preparation session on Sundays (please flyer for further
                                    details)
                                </li>
                                <li>Recommended books include: Radiological anatomy by Christenson’s book of physics,
Farr’s physics for medical imaging, MRI in practice by Catherine Westbrook, Basic
physics books, various videos related to physics available under google search/ you
tube/various Radiology teaching sites, Scholarly articles on imaging anatomy at various
journals and e-journals. 
</li>
                                 <li><strong>Exam preparation courses – free to attend:</strong> 
ICRI also conducts exam preparatory courses prior to examination for all those applied
or planning to apply for this exam; the process with be part of ICRI teaching session to
separate course fees to be paid. </li>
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
