const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "info123",  
    database: "xyz"
});

connection.connect(function(err){
    if(err){
        throw err;
    }
    console.log("Connected to MySQL");
});

// ---------------------- Doctor ----------------------

const doctors = [
['M.ravi',111,'psychiatry',true],
['S.giri',112,'dermatology',true],
['P.usha',113,'cardiologist',false],
['L.sita',114,'anesthesiology',true],
['K.tharun',115,'Neurologist',false],
['J.kiran',116,'general checkup',true]
];

connection.query(
"INSERT INTO doctor1(docName,ID,specialityIn,available) VALUES ?",
[doctors],
(err,result)=>{
    if(err){
        console.log("Doctor Error:",err);
    }else{
        console.log(result.affectedRows + " Doctor rows inserted");
    }
});

// ---------------------- Patients ----------------------

const patients = [
['M.rajesh',60,'male','H. no. 1-111/3, tej towers',260],
['M.ganesh',50,'male','H. no. 2-223/4, Hitech city mumbai',261],
['M.upendra',52,'male','H. no. 1-777/3, navi mumbai',262],
['S.sitara',48,'female','H. no. 1-345/3, new delhi gandhi bazar',263],
['M.thanesh',60,'male','H. no. 1-852/7, chandini chowk delhi',264],
['J.kiranmai',60,'female','H. no. 1-112/5, guwahati towers',265]
];

connection.query(
"INSERT INTO patients1(patientsName,age,gender,address,room_no) VALUES ?",
[patients],
(err,result)=>{
    if(err){
        console.log("Patient Error:",err);
    }else{
        console.log(result.affectedRows + " Patient rows inserted");
    }
});

// ---------------------- Pharmacy ----------------------

const pharmacy = [
['astorvatatin',600,'statins','A33'],
['Lisinopril',550,'(ACE) Inhibitors','A34'],
['Metformin',20,'Biguanides','A35'],
['amlodinpine',126,'calcium channel blockers','A36'],
['Omeprazole',455,'proton pump inhibitors(PPIs)','A37'],
['Albuterol',356,'short-acting beta agonies(SABAs)','A38']
];

connection.query(
"INSERT INTO pharmacy(drugName,price,drugclass,rowcolumn) VALUES ?",
[pharmacy],
(err,result)=>{
    if(err){
        console.log("Pharmacy Error:",err);
    }else{
        console.log(result.affectedRows + " Pharmacy rows inserted");
    }
});

// ---------------------- Staff ----------------------

const staff = [
['M.rajesh khanna','emergency medical Technician/emergency department',25000],
['S.ganesh chakravathi','radilogic technologist/radiology department',30000],
['M.upendra naidu','clinical pharmacist/pharmacy department',18000],
['L.sitara devi','medical laboratory/laboratory department',20000],
['K.thanesh kumar','physical therapist/physiotherapy department',22000],
['J.rani kiramani','registered dietitian/nutrition department',21000]
];

connection.query(
"INSERT INTO staff1(EmpName,role_department,salary) VALUES ?",
[staff],
(err,result)=>{
    if(err){
        console.log("Staff Error:",err);
    }else{
        console.log(result.affectedRows + " Staff rows inserted");
    }

    connection.end();
});