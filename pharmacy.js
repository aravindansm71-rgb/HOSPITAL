const express = require("express");
const router = express.Router();

const pharmacy = [

{
    drugName:"astorvatatin",
    price:600,
    drugclass:"statins",
    rowcolumn:"A33"
},

{
    drugName:"Lisinopril",
    price:550,
    drugclass:"(ACE) Inhibitors",
    rowcolumn:"A34"
},

{
    drugName:"Metformin",
    price:20,
    drugclass:"Biguanides",
    rowcolumn:"A35"
},

{
    drugName:"amlodinpine",
    price:126,
    drugclass:"calcium channel blockers",
    rowcolumn:"A36"
},

{
    drugName:"Omeprazole",
    price:455,
    drugclass:"proton pump inhibitors(PPIs)",
    rowcolumn:"A37"
},

{
    drugName:"Albuterol",
    price:356,
    drugclass:"short-acting beta agonies(SABAs)",
    rowcolumn:"A38"
}

];

router.get("/", function(req, res){
    res.json(pharmacy);
});

module.exports = router;