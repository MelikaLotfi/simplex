const addVariableBtns = document.querySelectorAll(".add-variable__btn, .add-variable_plus");
const objectiveElem = document.querySelector(".objective");
const constraintDeleteBtn = document.querySelector(".constraint-row__delete");
const constraintBtn = document.querySelector(".constraint-btn");
const constraints = document.querySelector(".constraints");

let variableCount = 2;
const maxVariables = 4;

let constraintCount = 2;
const maxconstraint = 5;

const simplex = {
    objectives: [40, 50],
    constraints: [
        {coefficients: [1, 2], rhs: 40},
        {coefficients: [4, 3], rhs: 120},
    ],
};

function addVariable () {
    if (variableCount === maxVariables) return;

    variableCount++;

    if (variableCount <= maxVariables) {
        const varsElem = document.querySelectorAll(".objective__var");
        const lastVariable = varsElem[varsElem.length - 1];
        lastVariable.insertAdjacentHTML("beforeend", " +");

        objectiveElem.insertAdjacentHTML(
            "beforeend",

             `
            <label class="objective__term">
                <input type="number" class="objective__input input" step="any" value="">
                <span class="objective__var">X <sub>${variableCount}</sub></span>
            </label>
             `
        )

        addRemoveSpan();

        const rowsElem = document.querySelectorAll(".constraint-div");

        rowsElem.forEach(function(row) {
            const vars = row.querySelectorAll(".constraint-row__var");
            vars[vars.length - 1].insertAdjacentHTML("beforeend", " +");

            const signElem = row.querySelector(".constraint-row__sign");
            signElem.insertAdjacentHTML(
                "beforebegin", 

                `
                <label class="constraint-row__term">
                    <input type="number" class="constraint-row__input input" step="any" value="">
                     <span class="constraint-row__var">X <sub>${variableCount}</sub></span>
                </label>
                `
            )
        })
    }
}

function addRemoveSpan () {
    const removeBtn = document.querySelector(".remove-variable");
    if (removeBtn) {
        removeBtn.remove();
    } 

    const termsElem = document.querySelectorAll(".objective__term");
    termsElem[termsElem.length - 1].insertAdjacentHTML(
        "beforeend",

        `
        <span class="remove-variable">x</span>
        `
    )

    removeVariable();
}

function removeVariable () {
    const removeBtn = document.querySelector(".remove-variable");

    removeBtn.addEventListener("click", function () {
        const termsElem = document.querySelectorAll(".objective__term");
        termsElem[termsElem.length - 1].remove();

        const varsElem = document.querySelectorAll(".objective__var");
        const lastVariable = varsElem[varsElem.length - 1];
        lastVariable.innerHTML = lastVariable.innerHTML.replace(" +", "");

        const rowsElem = document.querySelectorAll(".constraint-div");
        rowsElem.forEach(function (row) {
            const term = row.querySelectorAll(".constraint-row__term");
            term[term.length - 1].remove();
            const vars = row.querySelectorAll(".constraint-row__var");
            const lastRowVar = vars[vars.length - 1];
            lastRowVar.innerHTML = lastRowVar.innerHTML.replace(" +", "");
        })

        variableCount--;
        if (variableCount > 2) {
            addRemoveSpan();
        }
    })
}

function createConstraint () {
    const constraintBtn = document.querySelector(".constraint-box__btn");

    if (constraintCount < maxconstraint) {
        constraintCount++;

        let termHtml = "";
        for (let i = 1; i <= variableCount; i++) {
            const plusText = i < variableCount ? " +" : "";
            termHtml += `
                <label class="constraint-row__term">
                    <input type="number" class="constraint-row__input input" step="any" value="1">
                    <span class="constraint-row__var">X <sub>${i}</sub>${plusText}</span>
                </label>
            `;
        }

        constraintBtn.insertAdjacentHTML(
            "beforebegin",
   
            `
              <div class="constraint-row">
                   <div class="constraint-div">
                       <span class="constraint-row__index">${constraintCount}.</span>
     
                       ${termHtml}
         
                       <span class="constraint-row__sign">&le;</span>
                       <input type="number" class="constraint-row__rhs input" step="any" value="4">
                   </div>
                                   
     
                   <div class="delete-div">
                       <button class="constraint-row__delete btn" type="button">
                           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="constraint-row__delete-svg">
                               <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                           </svg>
                       </button>
                   </div>
               </div>
               
            `
        )
    }
}

function indexInConstraint () {
    const constraintRows = document.querySelectorAll(".constraint-row");

    constraintRows.forEach(function (row, index) {
        const indexElem = row.querySelector(".constraint-row__index");

        indexElem.textContent = `${index + 1}.`;
    })
}

function constraintDelete (event) {
   const deleteBtn = event.target.closest(".constraint-row__delete");

   if (!deleteBtn) return;

   deleteBtn.closest(".constraint-row").remove();
   constraintCount--;

   indexInConstraint();
}

function buildTable () {
    const tableau = [];
    const constraints = simplex.constraints;
    const objectives = simplex.objectives;

    objectives.forEach(function (objective) {
        const object = [];
        const negativeObjective = objective * (-1);

        object.push(negativeObjective);
        console.log(object);

    })

    constraints.forEach(function (constraint, index) {
        const slacks = [];
        
        constraints.forEach(function (con) {
            slacks.push(0);
        })

        slacks[index] = 1;
        const row = [...constraint.coefficients, ...slacks, constraint.rhs];

        tableau.push(row);
    })

    

    console.log(tableau);
}

buildTable ();

addVariableBtns.forEach(function(btn) {
    btn.addEventListener("click", addVariable);
})

constraintBtn.addEventListener("click", createConstraint);
constraints.addEventListener("click", constraintDelete);