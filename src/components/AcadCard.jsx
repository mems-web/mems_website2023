
import './academic.css'
import Accordion from 'react-bootstrap/Accordion';
import grpphto from "./images/group_photo20232.jpg"
import stat from "./images/stat4.png"
import pgPhdRulesPdf from "./images/PG-PhD-Rules-and-Policies-May-2026.pdf"
import academicCalendarPdf from "./images/Academic-Calendar-2026-27.pdf"
import holidayListPdf from "./images/Holiday-List-2026.pdf"

const AcadCard = () => {

  return (
    <>
  
       
    <span className="heading">ACADEMICS</span>
    <div className='acad-image'>
      <img src={grpphto} alt="omk" />
      {/* Degree programs offered by the Department of Metallurgical Engineering and Materials Science at IIT Indore revolve around exploring the properties of matter and their practical utilization in various areas of science and engineering. */}
    </div>
    <div className="acad-body">
    <Accordion className='acad-content' defaultActiveKey={['-1']} >
      <Accordion.Item eventKey="0">
        <Accordion.Header> <div className="acad-head1">B.Tech. in Metallurgical Engineering and Materials Science (4 Years):</div></Accordion.Header>
        <Accordion.Body>
        Our comprehensive undergraduate program in Metallurgical Engineering and Materials Science offers a rigorous and diverse curriculum, equipping students with a strong foundation in the principles and applications of materials science, metallurgy, and related fields. Through a balanced blend of theoretical knowledge and practical training, students develop the necessary skills to contribute to the advancement of materials engineering in industries and research institutions.
        <div className="res-acc-body"> <a href="https://academic.iiti.ac.in/Document/2022-July-UG-Rules+Policies+Curriculum+Syllabi-of-Courses%2011%20October%202022.pdf">  Rules, Policies, Curriculum and
Courses of Study</a></div> 
        <div className="res-acc-body"> <a href="https://academic.iiti.ac.in/Admission/UG/Procedure%20for%20Online%20Registration%20for%20new%20UG%20students%20of%20AY%202023-24.pdf"> Registration link</a></div> 
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item eventKey="1">
        <Accordion.Header><div className="acad-head1">M.Tech. with Specialization in Materials Science and Engineering (2 Years):</div></Accordion.Header>
        <Accordion.Body>
        Our specialized Master's program in Materials Science and Engineering provides students with an in-depth understanding of the fundamental principles and advanced concepts in the field. Focusing on materials synthesis, characterization, and application, this program prepares graduates to tackle complex challenges in industries such as aerospace, energy, electronics, and manufacturing. With access to state-of-the-art laboratories and research opportunities, students gain hands-on experience to drive innovation and contribute to cutting-edge advancements in materials science.
        <div className="res-acc-body"> <a href="https://academic.iiti.ac.in/Document/new2023/2023-July-PG-PhD-Rules+Policies+Curriculum+Syllabi-of-Courses%2029%20August%202023.pdf"> Rules, Policies, Curriculum and
Courses of Study</a></div> 
        <div className="res-acc-body"> <a href="https://academic.iiti.ac.in/Document/2022-23_Academic_Calendar%20-%20Final%20-%2023-06-2022.pdf"> Registration link</a></div> 
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item eventKey="3">
        <Accordion.Header><div className="acad-head1">M.Tech. with Specialization in Metallurgical Engineering (2 Years):</div></Accordion.Header>
        <Accordion.Body>
        The Master's program in Metallurgical Engineering offers a specialized curriculum that delves into the principles, processes, and applications of metallurgy. With a focus on the extraction, production, and manipulation of metals and alloys, students gain comprehensive knowledge in areas such as physical metallurgy, materials characterization, corrosion science, and more. Equipped with advanced skills and expertise, graduates are prepared to lead research and development efforts, optimize industrial processes, and drive advancements in metallurgical engineering. 
        <div className="res-acc-body"> <a href="https://academic.iiti.ac.in/Document/new2023/2023-July-PG-PhD-Rules+Policies+Curriculum+Syllabi-of-Courses%2029%20August%202023.pdf">Rules, Policies, Curriculum and
Courses of Study </a></div>  
<div className="res-acc-body"> <a href="https://academic.iiti.ac.in/Document/2022-23_Academic_Calendar%20-%20Final%20-%2023-06-2022.pdf"> Registration link</a></div>
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item eventKey="2">
        <Accordion.Header><div className="acad-head1">Ph.D. Program</div></Accordion.Header>
        <Accordion.Body>
        Our PhD program provides an exceptional opportunity for aspiring researchers and scholars to contribute to the field of metallurgical engineering and materials science through cutting-edge research and innovation. Under the guidance of renowned faculty members, doctoral candidates engage in independent, original research that pushes the boundaries of knowledge in their chosen area of specialization. Through a combination of coursework, seminars, and hands-on research experience, students develop critical thinking, analytical skills, and expertise to become future leaders in academia, industry, and research institutions.
        <br />Minimum educational Qualifications (MEQs) and Qualifying Examination for Indiam applicants  criteria:
Masters’ degree (M.Tech. or M.E. or MS) in Metallurgy/ Materials Science and Engineering/ Mechanical/ Manufacturing/ Production Engineering/ Nanotechnology/
Engineering Science/ Engineering Physics/Ceramics Engineering/ Electronics/ Chemical Engineering/Energy Science and Engineering (with first division as defined by the
awarding Institute/ University) AND GATE qualified.
<br />
<div className='bold'>OR</div>
<br />
B.E./ B.Tech. degree in Metallurgy/ Materials Science and Engineering/ Mechanical/ Manufacturing/ Production Engineering/ Nanotechnology/ Engineering Science/Engineering Physics/Ceramics Engineering/ Electronics/ Chemical Engineering/Energy Science and Engineering (with first division as defined by the awarding Institute/
University) AND GATE qualified with a valid scorecard
<br />
<div className='bold'>OR</div>
<br />
Master degree (M.Sc.) in Chemistry/ Physics/ Materials Science/ Electronics/ Nanoscience and Technology/Forensic Science (with first division as defined by the awarding Institute/ University) AND GATE qualified with a valid score
card OR valid UGC-JRF/CSIR-JRF/DST Inspire fellowship/other equivalent Fellowship
(Please refer to the main page on our academic portal Link: 
https://academic.iiti.ac.in/phdadvt.php  for more details)
<div className='statsimg'><img src={stat} alt="" /></div>



        <div className="res-acc-body"> <a href={pgPhdRulesPdf} target="_blank" rel="noreferrer">Rules, Policies, Curriculum and
Courses of Study</a></div>
        <div className="res-acc-body"> <a href="https://phdapply.iiti.ac.in/" target="_blank" rel="noreferrer">Admission to PhD</a></div>
        <div className="res-acc-body"> <a href="https://www.iiti.ac.in/admissions/phd_info/engineering/important_dates" target="_blank" rel="noreferrer">Important Dates</a></div>
        </Accordion.Body>
      </Accordion.Item>
    
      <Accordion.Item eventKey="4">
        <Accordion.Header><div className="acad-head1">Academic Calendar for the year 2026-27
UG
PG/PHD</div></Accordion.Header>
        <Accordion.Body>
        <div className="res-acc-body"> <a href={academicCalendarPdf} target='_blank' rel="noreferrer"> click here to View the Academic Calendar</a></div> 
        <div className="res-acc-body"> <a href={holidayListPdf} target='_blank' rel="noreferrer"> List of Holidays</a></div> 

        </Accordion.Body>
      </Accordion.Item>
      
    </Accordion>
     
    {/* <div className="acad-content">
      <i onClick={()=>toggleState(1)}><FaPlus/></i>
      B.Tech. in Metallurgical Engineering and Materials Science (4 Years):</div>
   {show && showNumber=== 1 && <div className='acad-writeup'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex molestias voluptates deserunt quam delectus alias praesentium ducimus laboriosam natus incidunt dolor, earum omnis mollitia, autem nemo tempora reprehenderit veniam atque!</div>} 
    <div className="acad-content">  <i onClick={()=>toggleState(2)}><FaPlus/></i>M.Tech. with Specialization in Materials Science and Engineering (2 Years):</div>
    {show && showNumber=== 2 && <div className='acad-writeup'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex molestias voluptates deserunt quam delectus alias praesentium ducimus laboriosam natus incidunt dolor, earum omnis mollitia, autem nemo tempora reprehenderit veniam atque!</div>} 
    <div className="acad-content">  <i onClick={()=>toggleState(3)}><FaPlus/></i>M.Tech. with Specialization in Metallurgical Engineering (2 Years):</div>
    {show && showNumber=== 3 && <div className='acad-writeup'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex molestias voluptates deserunt quam delectus alias praesentium ducimus laboriosam natus incidunt dolor, earum omnis mollitia, autem nemo tempora reprehenderit veniam atque!</div>} 
    <div className="acad-content">  <i onClick={( )=>toggleState(4)}><FaPlus/></i>Ph.D. Program</div>
    {show && showNumber=== 4 && <div className='acad-writeup'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex molestias voluptates deserunt quam delectus alias praesentium ducimus laboriosam natus incidunt dolor, earum omnis mollitia, autem nemo tempora reprehenderit veniam atque!</div>} 
    <div className="acad-content"><a href="https://academic.iiti.ac.in/" target='_blank'  rel="noreferrer" >Click here to know the admission process for the degree programs offered by the Department of Metallurgical Engineering and Materials Science at IIT Indore</a></div> */}
   
    </div>
   
   
    </>
    
  )
}

export default AcadCard
